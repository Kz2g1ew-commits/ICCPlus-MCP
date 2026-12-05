import { evaluate } from '@antv/expr';
import { asArray, asNumber, asObjectArray, asString, cloneJson } from './json.js';
import { ModelIndex } from './model-index.js';
import {
  applyViewerLoadMigration,
  CMP_CHOICE,
  CMP_GROUP,
  CMP_NUMBER,
  CMP_POINT,
  CMP_ROW,
  formatLoadMigrationChange,
} from './requirement-migration.js';
import type { JsonObject, RequirementState } from './types.js';

export interface RequirementTrace {
  path: string;
  type: string;
  required: boolean;
  result: boolean;
  detail: string;
  children: RequirementTrace[];
  /** Fields the viewer's load-time migration rewrote before evaluation (top-level traces only). */
  loadMigration?: string[];
}

export interface RequirementEvaluation {
  met: boolean;
  traces: RequirementTrace[];
  state: Required<RequirementState>;
}

interface RuntimeState {
  selected: Record<string, number>;
  points: Record<string, number>;
  variables: Record<string, boolean>;
  words: Record<string, string>;
  rowSelections: Record<string, number>;
}

function compare(left: number, right: number, operator: string): boolean {
  switch (operator) {
    case '1': return left > right;
    case '2': return left >= right;
    case '3': return left === right;
    case '4': return left <= right;
    case '5': return left < right;
    case '6': return left !== right;
    default: return false;
  }
}

interface ExpressionNode {
  left: number | ExpressionNode;
  operator: string;
  right: number | ExpressionNode;
  priority: number;
}

function expressionPriority(operator: string, priority = 1): number {
  return priority * 10 + (['3', '4', '5'].includes(operator) ? 1 : 2);
}

function evaluateExpression(value: number | ExpressionNode): number {
  if (typeof value === 'number') return value;
  const left = evaluateExpression(value.left);
  const right = evaluateExpression(value.right);
  switch (value.operator) {
    case '1': return left + right;
    case '2': return left - right;
    case '3': return left * right;
    case '4': return right === 0 ? left : left / right;
    case '5': return right === 0 ? left : left % right;
    default: return left;
  }
}

function arithmetic(
  initial: number,
  operations: Array<{ operator: string; value: number; priority: number }>,
): number {
  let current: number | ExpressionNode = initial;
  for (const operation of operations) {
    const priority = expressionPriority(operation.operator, operation.priority);
    const node: ExpressionNode = {
      left: current,
      operator: operation.operator,
      right: operation.value,
      priority,
    };
    if (typeof current !== 'number' && priority < current.priority) {
      current = {
        left: current.left,
        operator: current.operator,
        right: {
          left: current.right,
          operator: operation.operator,
          right: operation.value,
          priority,
        },
        priority: current.priority,
      };
    } else {
      current = node;
    }
  }
  return evaluateExpression(current);
}

function buildState(project: JsonObject, supplied: RequirementState): RuntimeState {
  const index = new ModelIndex(project);
  const selected = { ...(supplied.selected ?? {}) };
  const points = Object.fromEntries(
    (index.byType.get('point') ?? []).map((entity) => [
      entity.id,
      asNumber(entity.value.startingSum),
    ]),
  );
  Object.assign(points, supplied.points ?? {});
  const variables = Object.fromEntries(
    (index.byType.get('variable') ?? []).map((entity) => [
      entity.id,
      entity.value.isTrue === true,
    ]),
  );
  Object.assign(variables, supplied.variables ?? {});
  const words = Object.fromEntries(
    (index.byType.get('word') ?? []).map((entity) => [
      entity.id,
      asString(entity.value.replaceText),
    ]),
  );
  Object.assign(words, supplied.words ?? {});
  const rowSelections: Record<string, number> = {};
  for (const row of [...(index.byType.get('row') ?? []), ...(index.byType.get('backpack_row') ?? [])]) {
    rowSelections[row.id] = (index.byType.get('choice') ?? [])
      .filter((choice) => choice.parentId === row.id)
      .filter((choice) => (selected[choice.id] ?? 0) !== 0)
      .length;
  }
  Object.assign(rowSelections, supplied.rowSelections ?? {});
  for (const [id, value] of Object.entries(variables)) {
    if (value && selected[id] === undefined) selected[id] = 1;
  }
  return { selected, points, variables, words, rowSelections };
}

interface EvaluationContext {
  project: JsonObject;
  index: ModelIndex;
  state: RuntimeState;
}

function entityValue(context: EvaluationContext, id: string, types: Array<Parameters<ModelIndex['one']>[1]>): JsonObject | undefined {
  for (const type of types) {
    const entity = context.index.one(id, type);
    if (entity) return entity.value;
  }
  return undefined;
}

// choice.isSelectableMultiple && choice.isMultipleUseVariable ? multipleUseVariable : Number(isActive)
function choiceValue(context: EvaluationContext, id: string): number {
  const choice = entityValue(context, id, ['choice', 'selectable_addon']);
  if (!choice) return 0;
  const count = context.state.selected[id] ?? 0;
  if (choice.isSelectableMultiple === true && choice.isMultipleUseVariable === true) return count;
  return count > 0 ? 1 : 0;
}

function pointValue(context: EvaluationContext, id: string): number {
  return context.state.points[id] ?? 0;
}

function stringList(value: JsonObject[string] | undefined): string[] {
  return asArray(value).filter((item): item is string => typeof item === 'string');
}

function groupSelectionCount(context: EvaluationContext, groupIds: string[]): number {
  let count = 0;
  for (const groupId of groupIds) {
    const group = context.index.one(groupId, 'group');
    for (const id of stringList(group?.value.elements)) {
      if ((context.state.selected[id] ?? 0) > 0) count += 1;
    }
  }
  return count;
}

function rowSelectionCount(context: EvaluationContext, rowIds: string[]): number {
  return rowIds.reduce((total, id) => total + (context.state.rowSelections[id] ?? 0), 0);
}

function comparisonTarget(context: EvaluationContext, node: JsonObject, idField: 'reqId1' | 'id', numberField: 'reqPoints' | 'points'): { value: number; label: string } {
  const cmpType = node.cmpType;
  if (cmpType === CMP_NUMBER && node[numberField] !== undefined) {
    const value = Number(node[numberField]);
    return { value, label: String(value) };
  }
  if (cmpType === CMP_POINT && node[idField] !== undefined) {
    const id = asString(node[idField]);
    return { value: pointValue(context, id), label: `point ${id}` };
  }
  if (cmpType === CMP_CHOICE && idField === 'id' && node.id !== undefined) {
    const id = asString(node.id);
    return { value: choiceValue(context, id), label: `choice ${id}` };
  }
  if (cmpType === CMP_GROUP && Array.isArray(node.selTargets)) {
    const ids = stringList(node.selTargets);
    return { value: groupSelectionCount(context, ids), label: `groups ${ids.join(',')}` };
  }
  if (cmpType === CMP_ROW && Array.isArray(node.selTargets)) {
    const ids = stringList(node.selTargets);
    return { value: rowSelectionCount(context, ids), label: `rows ${ids.join(',')}` };
  }
  if (cmpType === CMP_CHOICE) {
    // v2.11.2 checkReq has no Choice branch for the main target, so it stays 0.
    return { value: 0, label: 'choice target (ICC Plus v2.11.2 evaluates it as 0)' };
  }
  return { value: 0, label: `unsupported target ${JSON.stringify(cmpType ?? null)} (0)` };
}

function comparisonSource(context: EvaluationContext, node: JsonObject): { value: number; label: string } {
  const type = asString(node.type);
  switch (type) {
    case 'points':
    case 'pointCompare': {
      const id = asString(node.reqId);
      return { value: pointValue(context, id), label: `point ${id}` };
    }
    case 'choice': {
      const id = asString(node.reqId);
      return { value: choiceValue(context, id), label: `choice ${id}` };
    }
    case 'selFromGroups': {
      const ids = stringList(node.selGroups);
      return { value: groupSelectionCount(context, ids), label: `selected in groups ${ids.join(',')}` };
    }
    case 'selFromRows': {
      const ids = stringList(node.selRows);
      return { value: rowSelectionCount(context, ids), label: `selected in rows ${ids.join(',')}` };
    }
    default: {
      const rows = context.index.byType.get('row') ?? [];
      return { value: rowSelectionCount(context, rows.map((row) => row.id)), label: 'selected in all rows' };
    }
  }
}

function globalRequirementMet(context: EvaluationContext, id: string, globalStack: string[]): { met: boolean; traces: RequirementTrace[]; detail: string } {
  if (globalStack.includes(id)) {
    return { met: false, traces: [], detail: `cycle detected: ${[...globalStack, id].join(' -> ')}` };
  }
  const global = context.index.one(id, 'global_requirement');
  if (!global) return { met: false, traces: [], detail: `global requirement ${id} not found` };
  const evaluated = evaluateList(
    context,
    asObjectArray(global.value.requireds),
    `${global.path}/requireds`,
    [...globalStack, id],
  );
  return { met: evaluated.met, traces: evaluated.traces, detail: `global requirement ${id}` };
}

const CUSTOM_TOKEN = /\{([^:{}]+):([^{}]+)\}/g;

function customExpression(context: EvaluationContext, source: string, globalStack: string[]): string {
  return source.replace(CUSTOM_TOKEN, (_match, kind: string, id: string) => {
    switch (kind) {
      case 'point': {
        if (context.index.one(id, 'point')) return `${pointValue(context, id)}`;
        break;
      }
      case 'choice': {
        if (entityValue(context, id, ['choice', 'selectable_addon'])) return `${choiceValue(context, id)}`;
        break;
      }
      case 'row': {
        if (entityValue(context, id, ['row', 'backpack_row'])) return `${context.state.rowSelections[id] ?? 0}`;
        break;
      }
      case 'word': {
        if (context.index.one(id, 'word')) return `"${context.state.words[id] ?? ''}"`;
        break;
      }
      case 'variable': {
        if (context.index.one(id, 'variable')) return `${Number(context.state.variables[id] === true)}`;
        break;
      }
      case 'req': {
        if (context.index.one(id, 'global_requirement')) {
          return `${Number(globalRequirementMet(context, id, globalStack).met)}`;
        }
        break;
      }
    }
    return '0';
  });
}

function wordMatches(context: EvaluationContext, requirement: JsonObject): { matched: boolean; detail: string } {
  const id = asString(requirement.reqId);
  if (!context.index.one(id, 'word')) return { matched: false, detail: `word ${id} not found` };
  const current = context.state.words[id] ?? '';
  const expected = asObjectArray(requirement.orRequired)
    .map((item) => item.req)
    .filter((item) => item !== undefined);
  return {
    matched: expected.some((item) => item === current),
    detail: `${id}=${JSON.stringify(current)}`,
  };
}

function evaluateOne(
  context: EvaluationContext,
  requirement: JsonObject,
  path: string,
  globalStack: string[],
): RequirementTrace {
  const type = asString(requirement.type);
  const required = requirement.required !== false;
  const children = asObjectArray(requirement.requireds).map((child, childIndex) =>
    evaluateOne(context, child, `${path}/requireds/${childIndex}`, globalStack)
  );
  let result = false;
  let detail = '';

  const evaluateAlternatives = (): RequirementTrace[] => {
    const alternatives = asObjectArray(requirement.orRequireds).map((child, childIndex) =>
      evaluateOne(context, child, `${path}/orRequireds/${childIndex}`, globalStack)
    );
    children.push(...alternatives);
    return alternatives;
  };

  if (required) {
    switch (type) {
      case 'id': {
        const [id = '', countText = '0'] = asString(requirement.reqId).split('/ON#');
        const count = Number.parseInt(countText, 10);
        const current = context.state.selected[id] ?? 0;
        result = count > 0 ? current >= count : current > 0;
        detail = `${id} selected ${current} time(s)`;
        break;
      }
      case 'points':
      case 'pointCompare':
      case 'choice':
      case 'selFromGroups':
      case 'selFromRows':
      case 'selFromWhole': {
        const source = comparisonSource(context, requirement);
        const target = comparisonTarget(context, requirement, 'reqId1', 'reqPoints');
        const operations = asObjectArray(requirement.more).map((operand) => ({
          operator: asString(operand.operator, '1') || '1',
          value: comparisonTarget(context, operand, 'id', 'points').value,
          priority: asNumber(operand.priority, 1),
        }));
        const computed = arithmetic(target.value, operations);
        result = compare(source.value, computed, asString(requirement.operator));
        detail = `${source.label}=${source.value} compared with ${target.label}`
          + (operations.length > 0 ? ` -> computed ${computed}` : '');
        break;
      }
      case 'or': {
        const alternatives = evaluateAlternatives();
        const met = alternatives.filter((item) => item.result).length;
        const threshold = asNumber(requirement.orNum, 1);
        result = met >= threshold;
        detail = `${met} of ${alternatives.length} met; need ${threshold}`;
        break;
      }
      case 'gid': {
        const global = globalRequirementMet(context, asString(requirement.reqId), globalStack);
        children.push(...global.traces);
        result = global.met;
        detail = global.detail;
        break;
      }
      case 'word': {
        const word = wordMatches(context, requirement);
        result = word.matched;
        detail = word.detail;
        break;
      }
      case 'custom': {
        const expression = customExpression(context, asString(requirement.reqId), globalStack);
        try {
          const value = evaluate(expression);
          result = Boolean(value);
          detail = `${expression} => ${JSON.stringify(value)}`;
        } catch (error) {
          result = false;
          detail = `${expression} failed: ${error instanceof Error ? error.message : String(error)}`;
        }
        break;
      }
      default:
        detail = `unknown requirement type ${JSON.stringify(type)}`;
    }
  } else {
    switch (type) {
      case 'id': {
        const [id = '', countText = '0'] = asString(requirement.reqId).split('/ON#');
        const count = Number.parseInt(countText, 10);
        const current = context.state.selected[id] ?? 0;
        result = !(count > 0 ? current >= count : current > 0);
        detail = `${id} selected ${current} time(s); must not be`;
        break;
      }
      case 'or': {
        if (Array.isArray(requirement.orRequireds)) {
          const alternatives = evaluateAlternatives();
          const met = alternatives.filter((item) => item.result).length;
          const threshold = asNumber(requirement.orNum, 1);
          result = met < alternatives.length - threshold + 1;
          detail = `${met} alternatives met under inverted X-of rule`;
          break;
        }
        const global = globalRequirementMet(context, asString(requirement.reqId), globalStack);
        result = context.index.one(asString(requirement.reqId), 'global_requirement') ? !global.met : false;
        detail = 'orRequireds is missing, so ICC Plus falls through to the global requirement branch';
        break;
      }
      case 'gid': {
        const id = asString(requirement.reqId);
        const global = globalRequirementMet(context, id, globalStack);
        children.push(...global.traces);
        result = context.index.one(id, 'global_requirement') ? !global.met : false;
        detail = `inverted ${global.detail}`;
        break;
      }
      case 'word': {
        // ICC Plus v2.11 checks a False word requirement exactly like a True one.
        const word = wordMatches(context, requirement);
        result = word.matched;
        detail = `${word.detail}; ICC Plus v2.11 does not invert False word requirements`;
        break;
      }
      default:
        detail = `ICC Plus only defines negative semantics for id, or, gid, and word; ${type} is false`;
    }
  }

  return { path, type, required, result, detail, children };
}

function evaluateList(
  context: EvaluationContext,
  requirements: JsonObject[],
  basePath: string,
  globalStack: string[],
): { met: boolean; traces: RequirementTrace[] } {
  let met = true;
  const traces: RequirementTrace[] = [];
  for (let index = 0; index < requirements.length; index += 1) {
    const path = `${basePath}/${index}`;
    const requirement = cloneJson(requirements[index]!);
    const migration = applyViewerLoadMigration(requirement, path);
    const trace = evaluateOne(context, requirement, path, globalStack);
    if (migration.length > 0) trace.loadMigration = migration.map(formatLoadMigrationChange);
    traces.push(trace);
    const prerequisitePrefix = `${trace.path}/requireds/`;
    const prerequisitesMet = trace.children
      .filter((child) => {
        if (!child.path.startsWith(prerequisitePrefix)) return false;
        return !child.path.slice(prerequisitePrefix.length).includes('/');
      })
      .every((child) => child.result);
    if (prerequisitesMet) met = met && trace.result;
  }
  return { met, traces };
}

export function evaluateRequirements(
  project: JsonObject,
  requirements: JsonObject[],
  suppliedState: RequirementState = {},
  basePath = '/requirements',
): RequirementEvaluation {
  const state = buildState(project, suppliedState);
  const context: EvaluationContext = { project, index: new ModelIndex(project), state };
  const result = evaluateList(context, requirements, basePath, []);
  return { ...result, state };
}

export function evaluateEntityRequirements(
  project: JsonObject,
  entityReference: string,
  suppliedState: RequirementState = {},
): RequirementEvaluation {
  const index = new ModelIndex(project);
  const matches = entityReference.startsWith('/')
    ? [index.pathMap.get(entityReference)].filter((item): item is NonNullable<typeof item> => Boolean(item))
    : index.find(entityReference);
  if (matches.length !== 1) {
    throw new Error(
      matches.length === 0
        ? `Entity not found: ${entityReference}`
        : `Entity reference is ambiguous: ${entityReference}`,
    );
  }
  const entity = matches[0]!;
  return evaluateRequirements(
    project,
    asObjectArray(entity.value.requireds),
    suppliedState,
    `${entity.path}/requireds`,
  );
}
