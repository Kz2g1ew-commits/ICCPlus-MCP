import { asObjectArray, asString, isJsonObject } from './json.js';
import type { JsonObject } from './types.js';

// ICC Plus v2.11 comparison target kinds (ICCPlus/src/lib/store/constants.ts).
export const CMP_NUMBER = 0;
export const CMP_POINT = 1;
export const CMP_CHOICE = 2;
export const CMP_ROW = 3;
export const CMP_GROUP = 4;

export const COMPARISON_TARGET_NAMES: Record<number, string> = {
  [CMP_NUMBER]: 'number',
  [CMP_POINT]: 'point',
  [CMP_CHOICE]: 'choice',
  [CMP_ROW]: 'row',
  [CMP_GROUP]: 'group',
};

// Requirement types evaluated by the unified v2.11 Comparison branch of checkReq.
export const COMPARISON_TYPES = new Set([
  'points', 'pointCompare', 'choice', 'selFromGroups', 'selFromRows', 'selFromWhole',
]);
// Types that upstream migrateReq rewrites ('choice' did not exist before v2.11).
const MIGRATED_COMPARISON_TYPES = new Set([
  'points', 'pointCompare', 'selFromGroups', 'selFromRows', 'selFromWhole',
]);
export const SELECTION_COUNT_TYPES = new Set(['selFromGroups', 'selFromRows', 'selFromWhole']);

// Pre-v2.11 "Selected X From" operators → v2.11 comparison operators.
// '1' at least, '2' exactly, '3' at most, '4' not exactly.
const SEL_FROM_OPERATOR_MAP: Record<string, string> = { '1': '2', '2': '3', '3': '4', '4': '6' };
const OPERATOR_TO_SEL_FROM: Record<string, string> = { '2': '1', '3': '2', '4': '3', '6': '4' };

export interface LoadMigrationChange {
  path: string;
  field: string;
  before: unknown;
  after: unknown;
  /** True when the node already had a cmpType, so the rewrite overrides v2.11-authored data. */
  authored: boolean;
  /** True when the field belongs to the top-level requirement but was rewritten by a nested node. */
  viaNested: boolean;
}

function describe(value: unknown): string {
  return value === undefined ? 'undefined' : JSON.stringify(value);
}

export function formatLoadMigrationChange(change: LoadMigrationChange): string {
  return `${change.path}/${change.field}: ${describe(change.before)} -> ${describe(change.after)}`;
}

/**
 * Reproduces upstream migrateReq as shipped in v2.11.2, quirks included, and
 * mutates the requirement in place.
 *
 * initializeApp passes tempApp.appVersion, but projects store their version
 * in `version`, so the version gate always sees undefined and the migration
 * runs on every load of every project. It also assigns `req.reqPoints =
 * req.selNum` on the top-level requirement even when the selection-count node
 * is nested. The viewer evaluates the migrated data, so the evaluator applies
 * this before evaluating, and validation reports rewrites of authored data.
 */
export function applyViewerLoadMigration(top: JsonObject, path: string): LoadMigrationChange[] {
  const changes: LoadMigrationChange[] = [];
  const set = (
    target: JsonObject,
    targetPath: string,
    field: string,
    value: unknown,
    authored: boolean,
    viaNested = false,
  ): void => {
    const before = target[field];
    if (Object.is(before, value)) return;
    if (value === undefined) delete target[field];
    else target[field] = value as JsonObject[string];
    changes.push({ path: targetPath, field, before, after: value, authored, viaNested });
  };

  const visit = (node: JsonObject, nodePath: string): void => {
    const type = asString(node.type);
    if (MIGRATED_COMPARISON_TYPES.has(type)) {
      const authored = node.cmpType !== undefined;
      if (SELECTION_COUNT_TYPES.has(type)) {
        if (top.selNum !== undefined) {
          const viaNested = node !== top;
          // A nested node rewrites the top-level reqPoints; that only matters
          // when the top-level requirement compares against a number.
          const relevant = viaNested
            ? COMPARISON_TYPES.has(asString(top.type)) && top.cmpType === CMP_NUMBER
            : authored;
          set(top, path, 'reqPoints', top.selNum, relevant, viaNested);
        }
        set(
          node,
          nodePath,
          'operator',
          node.selFromOperators !== undefined
            ? SEL_FROM_OPERATOR_MAP[String(node.selFromOperators)]
            : '1',
          authored,
        );
      }
      if (node.cmpType === undefined) {
        set(node, nodePath, 'cmpType', type === 'pointCompare' ? CMP_POINT : CMP_NUMBER, false);
      }
      const more = asObjectArray(node.more);
      for (let index = 0; index < more.length; index += 1) {
        const operand = more[index]!;
        const operandAuthored = operand.cmpType !== undefined;
        if (operand.type === 'id') {
          set(operand, `${nodePath}/more/${index}`, 'cmpType', CMP_POINT, operandAuthored);
        } else if (operand.type === 'points') {
          set(operand, `${nodePath}/more/${index}`, 'cmpType', CMP_NUMBER, operandAuthored);
        }
      }
    } else if (type === 'or') {
      const alternatives = asObjectArray(node.orRequireds);
      for (let index = 0; index < alternatives.length; index += 1) {
        visit(alternatives[index]!, `${nodePath}/orRequireds/${index}`);
      }
    }
    const prerequisites = asObjectArray(node.requireds);
    for (let index = 0; index < prerequisites.length; index += 1) {
      visit(prerequisites[index]!, `${nodePath}/requireds/${index}`);
    }
  };

  visit(top, path);
  return changes;
}

/** Changes that alter how v2.11-authored requirement data evaluates. */
export function harmfulLoadMigrationChanges(changes: LoadMigrationChange[]): LoadMigrationChange[] {
  return changes.filter((change) => {
    if (change.field === 'cmpType' && change.before === undefined) return false;
    if (!change.authored) return false;
    return String(change.before) !== String(change.after);
  });
}

function containsSelectionCount(node: JsonObject): boolean {
  if (SELECTION_COUNT_TYPES.has(asString(node.type))) return true;
  if (asString(node.type) === 'or' && asObjectArray(node.orRequireds).some(containsSelectionCount)) return true;
  return asObjectArray(node.requireds).some(containsSelectionCount);
}

/**
 * Normalization for one top-level requirement.
 *
 * Legacy (pre-v2.11) comparison nodes without cmpType are migrated with the
 * intended semantics, using each node's own selNum. Every node is then made
 * stable under the viewer's load-time migration: selNum and selFromOperators
 * are kept in sync with reqPoints and operator, which v2.11 no longer reads
 * for evaluation.
 */
export function normalizeComparisonRequirement(
  top: JsonObject,
  path: string,
  legacyProject: boolean,
  changes: string[],
): void {
  const visit = (node: JsonObject, nodePath: string): void => {
    const type = asString(node.type);
    if (MIGRATED_COMPARISON_TYPES.has(type) && node.cmpType === undefined) {
      if (legacyProject && SELECTION_COUNT_TYPES.has(type)) {
        if (typeof node.selNum === 'number') node.reqPoints = node.selNum;
        node.operator = node.selFromOperators !== undefined
          ? SEL_FROM_OPERATOR_MAP[String(node.selFromOperators)] ?? '1'
          : '1';
      }
      node.cmpType = type === 'pointCompare' ? CMP_POINT : CMP_NUMBER;
      if (legacyProject) {
        for (const operand of asObjectArray(node.more)) {
          if (operand.cmpType !== undefined) continue;
          if (operand.type === 'id') operand.cmpType = CMP_POINT;
          else if (operand.type === 'points') operand.cmpType = CMP_NUMBER;
        }
      }
      changes.push(`Migrated comparison requirement to the ICC Plus v2.11 format at ${nodePath}.`);
    } else if (type === 'choice' && node.cmpType === undefined) {
      node.cmpType = CMP_NUMBER;
      changes.push(`Initialized comparison target at ${nodePath}.`);
    }
    if (SELECTION_COUNT_TYPES.has(type)) {
      const operator = asString(node.operator);
      const selFrom = OPERATOR_TO_SEL_FROM[operator];
      if (operator === '1') {
        if (node.selFromOperators !== undefined) {
          delete node.selFromOperators;
          changes.push(`Removed selFromOperators so the viewer keeps operator ">" at ${nodePath}.`);
        }
      } else if (selFrom !== undefined && node.selFromOperators !== selFrom) {
        node.selFromOperators = selFrom;
        changes.push(`Synchronized selFromOperators with operator at ${nodePath}.`);
      }
    }
    if (type === 'or') {
      const alternatives = asObjectArray(node.orRequireds);
      for (let index = 0; index < alternatives.length; index += 1) {
        visit(alternatives[index]!, `${nodePath}/orRequireds/${index}`);
      }
    }
    const prerequisites = asObjectArray(node.requireds);
    for (let index = 0; index < prerequisites.length; index += 1) {
      visit(prerequisites[index]!, `${nodePath}/requireds/${index}`);
    }
  };
  visit(top, path);
  if (
    containsSelectionCount(top)
    && top.selNum !== undefined
    && typeof top.reqPoints === 'number'
    && top.selNum !== top.reqPoints
  ) {
    top.selNum = top.reqPoints;
    changes.push(`Synchronized selNum with reqPoints at ${path}.`);
  }
}

/** Calls back for every top-level requirement list that ICC Plus migrates on load. */
export function forEachRequirementList(
  project: JsonObject,
  callback: (requirements: JsonObject[], path: string) => void,
): void {
  const visitScores = (owner: JsonObject, ownerPath: string): void => {
    const scores = asObjectArray(owner.scores);
    for (let index = 0; index < scores.length; index += 1) {
      callback(asObjectArray(scores[index]!.requireds), `${ownerPath}/scores/${index}/requireds`);
    }
  };
  for (const key of ['rows', 'backpack']) {
    const rows = asObjectArray(project[key]);
    for (let rowIndex = 0; rowIndex < rows.length; rowIndex += 1) {
      const row = rows[rowIndex]!;
      const rowPath = `/${key}/${rowIndex}`;
      callback(asObjectArray(row.requireds), `${rowPath}/requireds`);
      const choices = asObjectArray(row.objects);
      for (let choiceIndex = 0; choiceIndex < choices.length; choiceIndex += 1) {
        const choice = choices[choiceIndex]!;
        const choicePath = `${rowPath}/objects/${choiceIndex}`;
        callback(asObjectArray(choice.requireds), `${choicePath}/requireds`);
        visitScores(choice, choicePath);
        const addons = asObjectArray(choice.addons);
        for (let addonIndex = 0; addonIndex < addons.length; addonIndex += 1) {
          const addon = addons[addonIndex]!;
          const addonPath = `${choicePath}/addons/${addonIndex}`;
          callback(asObjectArray(addon.requireds), `${addonPath}/requireds`);
          visitScores(addon, addonPath);
        }
      }
    }
  }
  const globals = asObjectArray(project.globalRequirements);
  for (let index = 0; index < globals.length; index += 1) {
    const global = globals[index]!;
    if (isJsonObject(global)) callback(asObjectArray(global.requireds), `/globalRequirements/${index}/requireds`);
  }
}
