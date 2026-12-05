import { describe, expect, it } from 'vitest';
import { createDefaultProject } from '../src/domain/factories.js';
import { insertEntity, updateEntity } from '../src/domain/mutations.js';
import { normalizeProject } from '../src/domain/normalize.js';
import { evaluateRequirements } from '../src/domain/requirements.js';
import { validateProject } from '../src/domain/validation.js';
import type { JsonObject } from '../src/domain/types.js';

function requirement(type: string, values: JsonObject = {}): JsonObject {
  return {
    required: true,
    requireds: [],
    orRequired: [],
    orRequireds: [],
    id: '',
    type,
    reqId: '',
    reqId1: '',
    reqId2: '',
    reqId3: '',
    reqPoints: 0,
    showRequired: false,
    operator: '1',
    beforeText: '',
    afterText: '',
    more: [],
    ...values,
  };
}

describe('requirement evaluator', () => {
  it('evaluates every ICC Plus requirement family with traces', () => {
    const project = createDefaultProject();
    insertEntity(project, { type: 'point', values: { id: 'gold', startingSum: 10 } });
    insertEntity(project, { type: 'point', values: { id: 'silver', startingSum: 4 } });
    insertEntity(project, { type: 'word', values: { id: 'name', replaceText: 'Ada' } });
    insertEntity(project, { type: 'row', values: { id: 'row-a' } });
    insertEntity(project, { type: 'choice', parent: 'row-a', values: { id: 'choice-a' } });
    insertEntity(project, {
      type: 'group',
      values: { id: 'group-a', elements: ['choice-a'], rowElements: ['row-a'] },
    });
    insertEntity(project, {
      type: 'global_requirement',
      values: {
        id: 'global-a',
        requireds: [requirement('id', { reqId: 'choice-a' })],
      },
    });

    const requirements = [
      requirement('id', { reqId: 'choice-a' }),
      requirement('points', { reqId: 'gold', reqPoints: 5, operator: '2' }),
      requirement('pointCompare', {
        reqId: 'gold',
        reqId1: 'silver',
        operator: '1',
        more: [{ operator: '1', type: 'points', points: 2 }],
      }),
      requirement('or', {
        orNum: 1,
        orRequireds: [requirement('id', { reqId: 'choice-a' })],
      }),
      requirement('selFromGroups', {
        selGroups: ['group-a'],
        selNum: 1,
        selFromOperators: '1',
      }),
      requirement('selFromRows', {
        selRows: ['row-a'],
        selNum: 1,
        selFromOperators: '1',
      }),
      requirement('selFromWhole', { selNum: 1, selFromOperators: '1' }),
      requirement('gid', { reqId: 'global-a' }),
      requirement('word', { reqId: 'name', orRequired: [{ req: 'Ada' }] }),
      requirement('id', { required: false, reqId: 'choice-b' }),
    ];
    const evaluation = evaluateRequirements(project, requirements, {
      selected: { 'choice-a': 1 },
    });

    expect(evaluation.met).toBe(true);
    expect(evaluation.traces).toHaveLength(requirements.length);
    expect(evaluation.traces.every((trace) => trace.result)).toBe(true);
  });

  it('uses nested requirements as conditions for whether a parent participates', () => {
    const project = createDefaultProject();
    const conditional = requirement('id', {
      reqId: 'missing-parent',
      requireds: [requirement('id', { reqId: 'missing-prerequisite' })],
    });
    expect(evaluateRequirements(project, [conditional]).met).toBe(true);
  });

  it('matches ICC Plus point-comparison operator and explicit priority semantics', () => {
    const project = createDefaultProject();
    insertEntity(project, { type: 'point', values: { id: 'left', startingSum: 20 } });
    insertEntity(project, { type: 'point', values: { id: 'base', startingSum: 2 } });
    const comparison = requirement('pointCompare', {
      reqId: 'left',
      reqId1: 'base',
      operator: '3',
      more: [
        { operator: '1', type: 'points', points: 3, priority: 2 },
        { operator: '3', type: 'points', points: 4, priority: 3 },
      ],
    });

    const evaluation = evaluateRequirements(project, [comparison]);
    expect(evaluation.met).toBe(true);
    expect(evaluation.traces[0]?.detail).toContain('computed 20');
  });

  it('counts active multi-select entities once per row and excludes backpack rows from whole-project counts', () => {
    const project = createDefaultProject();
    insertEntity(project, { type: 'row', values: { id: 'main' } });
    insertEntity(project, { type: 'choice', parent: 'main', values: { id: 'multi' } });
    insertEntity(project, { type: 'backpack_row', values: { id: 'pack' } });
    insertEntity(project, { type: 'choice', parent: 'pack', values: { id: 'stored' } });

    const rowCount = requirement('selFromRows', {
      selRows: ['main'],
      selNum: 1,
      selFromOperators: '2',
    });
    const wholeCount = requirement('selFromWhole', {
      selNum: 1,
      selFromOperators: '2',
    });
    const evaluation = evaluateRequirements(project, [rowCount, wholeCount], {
      selected: { multi: 4, stored: 1 },
    });

    expect(evaluation.met).toBe(true);
    expect(evaluation.traces.map((trace) => trace.detail)).toEqual([
      'selected in rows main=1 compared with 1',
      'selected in all rows=1 compared with 1',
    ]);
  });

  it('evaluates v2.11 comparison sources, targets, and operands', () => {
    const project = createDefaultProject();
    insertEntity(project, { type: 'point', values: { id: 'gold', startingSum: 7 } });
    insertEntity(project, { type: 'row', values: { id: 'r1' } });
    insertEntity(project, { type: 'row', values: { id: 'r2' } });
    insertEntity(project, {
      type: 'choice',
      parent: 'r1',
      values: { id: 'multi', isSelectableMultiple: true, isMultipleUseVariable: true },
    });
    insertEntity(project, { type: 'choice', parent: 'r1', values: { id: 'single' } });
    insertEntity(project, { type: 'choice', parent: 'r2', values: { id: 'other' } });
    insertEntity(project, { type: 'group', values: { id: 'g', elements: ['single', 'other'] } });

    const requirements = [
      // choice source (multi-use variable) >= 3
      requirement('choice', { reqId: 'multi', operator: '2', cmpType: 0, reqPoints: 3 }),
      // selected in r1 (2) == selected in group g (2); selFromOperators '2'
      // keeps "==" through the viewer load migration.
      requirement('selFromRows', { selRows: ['r1'], operator: '3', selFromOperators: '2', cmpType: 4, selTargets: ['g'] }),
      // gold (7) == row r2 (1) + choice multi (3) * 2, but the viewer resets
      // the choice operand to a point operand on load, so it computes 1 + 0 * 2.
      requirement('points', {
        reqId: 'gold',
        operator: '3',
        cmpType: 3,
        selTargets: ['r2'],
        more: [{ operator: '1', type: 'id', cmpType: 2, id: 'multi', priority: 1 }, { operator: '3', type: 'points', cmpType: 0, points: 2, priority: 1 }],
      }),
    ];
    const evaluation = evaluateRequirements(project, requirements, {
      selected: { multi: 3, single: 1, other: 1 },
    });
    expect(evaluation.traces.map((trace) => trace.result)).toEqual([true, true, false]);
    expect(evaluation.traces[2]?.detail).toContain('computed 1');
    // The CHOICE operand of type "id" is reset to a point operand on load.
    expect(evaluation.traces[2]?.loadMigration?.[0]).toContain('/more/0/cmpType: 2 -> 1');
  });

  it('evaluates custom expressions with the upstream expression engine', () => {
    const project = createDefaultProject();
    insertEntity(project, { type: 'point', values: { id: 'gold', startingSum: 12 } });
    insertEntity(project, { type: 'word', values: { id: 'name', replaceText: 'Ada' } });
    insertEntity(project, { type: 'variable', values: { id: 'flag', isTrue: true } });
    insertEntity(project, { type: 'row', values: { id: 'r' } });
    insertEntity(project, { type: 'choice', parent: 'r', values: { id: 'c' } });
    insertEntity(project, {
      type: 'global_requirement',
      values: { id: 'has-c', requireds: [requirement('id', { reqId: 'c' })] },
    });

    const custom = (expression: string): JsonObject => requirement('custom', { reqId: expression });
    const evaluation = evaluateRequirements(project, [
      custom('{point:gold} >= 10 && {choice:c} === 1 && {row:r} === 1'),
      custom('{word:name} === "Ada" && {variable:flag} === 1 && {req:has-c} === 1'),
      custom('{point:gold} > 20 ? 1 : 0'),
      custom('{point:gold} >='),
    ], { selected: { c: 1 } });
    expect(evaluation.traces.map((trace) => trace.result)).toEqual([true, true, false, false]);
    expect(evaluation.traces[3]?.detail).toContain('failed');
  });

  it('reproduces the viewer load migration, including the top-level selNum quirk', () => {
    const project = createDefaultProject();
    insertEntity(project, { type: 'point', values: { id: 'gold', startingSum: 5 } });
    insertEntity(project, { type: 'row', values: { id: 'r' } });
    insertEntity(project, { type: 'choice', parent: 'r', values: { id: 'c' } });
    const top = requirement('points', {
      reqId: 'gold',
      operator: '2',
      cmpType: 0,
      reqPoints: 5,
      selNum: 1,
      requireds: [requirement('selFromRows', { selRows: ['r'], operator: '2', cmpType: 0, reqPoints: 1, selFromOperators: '1' })],
    });
    const evaluation = evaluateRequirements(project, [top], { selected: { c: 1 } });
    // The nested selection-count node copies the top-level selNum (1) into
    // the top-level reqPoints, so gold (5) >= 1 still passes.
    expect(evaluation.traces[0]?.loadMigration).toEqual(['/requirements/0/reqPoints: 5 -> 1']);
    expect(evaluation.met).toBe(true);
  });

  it('treats a False word requirement like a True one, as ICC Plus v2.11 does', () => {
    const project = createDefaultProject();
    insertEntity(project, { type: 'word', values: { id: 'name', replaceText: 'Ada' } });
    const negated = requirement('word', { required: false, reqId: 'name', orRequired: [{ req: 'Ada' }] });
    expect(evaluateRequirements(project, [negated]).met).toBe(true);
    insertEntity(project, { type: 'row', values: { id: 'r', requireds: [negated] } });
    expect(validateProject(project).diagnostics.map((item) => item.code))
      .toContain('requirement.word_not_inverted');
  });
});

describe('v2.11 requirement normalization and validation', () => {
  it('migrates pre-v2.11 selection counts with each node using its own selNum', () => {
    const project = createDefaultProject({ version: '2.10.14' });
    insertEntity(project, { type: 'row', values: { id: 'r' } });
    const legacyNested = requirement('selFromRows', { selRows: ['r'], selNum: 2, selFromOperators: '3' });
    delete legacyNested.cmpType;
    const legacyTop = requirement('or', { orNum: 1, orRequireds: [legacyNested] });
    insertEntity(project, { type: 'choice', parent: 'r', values: { id: 'c', requireds: [legacyTop] } });
    const choice = (project.rows as JsonObject[])[0]!.objects as JsonObject[];
    const nested = ((choice[0]!.requireds as JsonObject[])[0]!.orRequireds as JsonObject[])[0]!;
    expect(nested).toMatchObject({ cmpType: 0, reqPoints: 2, operator: '4', selFromOperators: '3', selNum: 2 });
    expect(validateProject(project).diagnostics.filter((item) => item.code === 'requirement.rewritten_on_load')).toEqual([]);
  });

  it('keeps authored selection-count operators stable across the viewer load migration', () => {
    const project = createDefaultProject();
    insertEntity(project, { type: 'row', values: { id: 'r' } });
    insertEntity(project, {
      type: 'choice',
      parent: 'r',
      values: {
        id: 'c',
        requireds: [requirement('selFromRows', { selRows: ['r'], operator: '4', reqPoints: 3, selNum: 1, selFromOperators: '1' })],
      },
    });
    const stored = ((project.rows as JsonObject[])[0]!.objects as JsonObject[])[0]!.requireds as JsonObject[];
    expect(stored[0]).toMatchObject({ cmpType: 0, operator: '4', reqPoints: 3, selNum: 3, selFromOperators: '3' });
    expect(normalizeProject(project).changes).toEqual([]);

    const evaluation = evaluateRequirements(project, stored, { selected: { c: 1 } });
    expect(evaluation.traces[0]?.loadMigration).toBeUndefined();
    expect(evaluation.met).toBe(true);
  });

  it('warns about v2.11.2 behavior that cannot be authored stably', () => {
    const project = createDefaultProject();
    insertEntity(project, { type: 'point', values: { id: 'gold' } });
    insertEntity(project, { type: 'row', values: { id: 'r' } });
    insertEntity(project, {
      type: 'choice',
      parent: 'r',
      values: {
        id: 'c',
        requireds: [
          requirement('selFromRows', { selRows: ['r'], operator: '5', reqPoints: 2 }),
          requirement('points', { reqId: 'gold', cmpType: 2, reqId1: 'c' }),
          requirement('points', { reqId: 'gold', cmpType: 0, more: [{ operator: '1', type: 'id', cmpType: 3, selTargets: ['missing-row'] }] }),
          requirement('custom', { reqId: '{point:gold} >= {point:nope} && {foo:bar}' }),
          requirement('custom', { reqId: '{point:gold} = 1' }),
        ],
      },
    });
    const codes = validateProject(project).diagnostics.map((item) => `${item.code}@${item.path}`);
    const base = '/rows/0/objects/0/requireds';
    expect(codes).toContain(`requirement.rewritten_on_load@${base}/0/operator`);
    expect(codes).toContain(`requirement.choice_target_ignored@${base}/1/cmpType`);
    expect(codes).toContain(`requirement.rewritten_on_load@${base}/2/more/0/cmpType`);
    expect(codes).toContain(`reference.missing@${base}/2/more/0/selTargets/0`);
    expect(codes).toContain(`reference.missing@${base}/3/reqId`);
    expect(codes).toContain(`requirement.custom_unknown_variable@${base}/3/reqId`);
    expect(codes).toContain(`requirement.custom_syntax@${base}/4/reqId`);
  });

  it('rewrites v2.11 requirement references when ids change', () => {
    const project = createDefaultProject();
    insertEntity(project, { type: 'point', values: { id: 'gold' } });
    insertEntity(project, { type: 'row', values: { id: 'r' } });
    insertEntity(project, { type: 'group', values: { id: 'g' } });
    insertEntity(project, {
      type: 'choice',
      parent: 'r',
      values: {
        id: 'c',
        requireds: [
          requirement('points', {
            reqId: 'gold',
            cmpType: 3,
            selTargets: ['r'],
            more: [{ operator: '1', type: 'id', cmpType: 4, selTargets: ['g'] }, { operator: '1', type: 'id', cmpType: 2, id: 'c' }],
          }),
          requirement('custom', { reqId: '{choice:c} + {row:r} + {point:gold} > 0' }),
        ],
      },
    });
    updateEntity(project, { reference: 'r', values: { id: 'r2' }, rewriteIdReferences: true });
    updateEntity(project, { reference: 'g', values: { id: 'g2' }, rewriteIdReferences: true });
    updateEntity(project, { reference: 'c', values: { id: 'c2' }, rewriteIdReferences: true });
    const stored = ((project.rows as JsonObject[])[0]!.objects as JsonObject[])[0]!.requireds as JsonObject[];
    expect(stored[0]).toMatchObject({
      selTargets: ['r2'],
      more: [{ selTargets: ['g2'] }, { id: 'c2' }],
    });
    expect(stored[1]!.reqId).toBe('{choice:c2} + {row:r2} + {point:gold} > 0');
  });
});
