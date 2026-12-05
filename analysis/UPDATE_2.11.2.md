# ICC Plus 2.10.14 → 2.11.2 update review

Reviewed on 2026-12-05 against source commit
`fd308460ee9196777c651c6fa1d90eb494f4b67e` and deployment commit
`40bcb3bdd8b425934c1c3a50e3d64ae1c3186814`.
Release notes are in upstream `ICCPlus/src/lib/information/InfoMain.svelte`.

## Upstream changes and MCP handling

| Upstream change | MCP handling |
| --- | --- |
| v2.10.15–v2.10.17: Neocities viewer, force-selected choices on build load, legacy browser support | Viewer runtime fixes only. |
| v2.11.0 reworks requirements: comparison requirements share one evaluator, `cmpType` picks the right-hand value (number, point, choice, row, group), `selTargets` lists rows or groups, `more` operands read by their own `cmpType`, new `choice` and `custom` types | Evaluator rewritten to the v2.11.2 `checkReq`/`getMoreValue` semantics. `custom` uses the same `@antv/expr` 1.0.2 engine and variable substitution. Validation checks every new reference field, custom-expression variables and syntax. Id renames rewrite `selTargets`, `more[].id`, and `{kind:ID}` tokens in custom expressions. |
| `migrateReq` converts pre-v2.11 requirements | See "Load-time migration" below. |
| v2.11.0 `showOrigScore`, `hideScoreUpdate` on choices and selectable addons; `Discount.showOrig`, `Score.discountShowOrigScore` runtime state | Schema regenerated; catalog notes added. `Discount.showOrig` is declared required, but discounts saved by older versions lack it and the viewer reads it as false, so validation treats it as optional. |
| v2.11.0 build code encoding, CORS-safe image download, crop size and row-editing performance fixes | Viewer/creator runtime only; catalog note added. |
| v2.11.1 row requirement deselection fix, v2.11.2 migration and requirement-text fixes | Runtime only. |
| Creator-only store functions moved to `editor.svelte.ts` | The analyzer now indexes both files, so catalog engine functions such as `autoSave`, `importData`, and `getRows` stay discoverable. |
| Viewer row/choice/addon/score/requirement markup moved from `lib/viewer` to `lib/shared` | The Custom CSS catalog now reads `lib/shared` too. It has the same 125 selectors as before. |

## Load-time migration

`initializeApp` calls `migrateReq(req, tempApp.appVersion)`, but projects store
their version in `version`, so the gate always sees `undefined` (treated as
1.18.9) and the migration runs on every load of every project, in the creator
and in both viewers. The built `app.js` reads `e.appVersion` as well. The
migration:

- sets `operator` of every selection-count requirement from
  `selFromOperators` ('1' at least → `>=`, '2' exactly → `==`, '3' at most →
  `<=`, '4' not exactly → `!=`), or to `>` when `selFromOperators` is missing;
- copies the **top-level** requirement's `selNum` into the top-level
  `reqPoints` whenever any node in the tree is a selection count;
- sets `cmpType` only when missing;
- resets every `more` operand of type `id` to a point operand and of type
  `points` to a number operand, discarding choice, row, and group operands.

The v2.11.2 creator writes `selNum` and `selFromOperators: '1'` on every new
requirement, so a selection-count requirement authored with any other
operator or value is rewritten the next time the project loads.

MCP handling:

- The evaluator applies the same rewrite to a copy before evaluating and
  reports the rewritten fields in `loadMigration` on top-level traces.
- Normalization migrates pre-v2.11 projects (`version` below 2.11.0) with the
  intended semantics, using each node's own `selNum`. For every project it
  then keeps `selFromOperators` and `selNum` in sync with `operator` and
  `reqPoints`, which v2.11 no longer reads for evaluation, so the viewer's
  rewrite leaves authored values unchanged. New comparison requirements
  created through the entity tools get a `cmpType` like the creator's.
- Validation warns (`requirement.rewritten_on_load`) where the rewrite still
  changes authored data: the `<` operator on selection counts, choice/row/group
  operands, and top-level values overwritten through a nested selection count.

## Other v2.11.2 behaviors reported by validation

- `cmpType` 2 (choice) as the main target has no branch in `checkReq` and
  evaluates as 0 (`requirement.choice_target_ignored`).
- A `required: false` word requirement passes when the word matches, like a
  `required: true` one (`requirement.word_not_inverted`).
- Comparison requirements with `required: false` always fail
  (`requirement.comparison_not_negatable`).

## Verification

- `npm run check`, `npm run build`, and all 47 tests in 8 files passed.
- Stdio smoke test passed with 27 tools.
- Upstream verification matched 308 source files, 2,108 functions, 75
  deployment files and 33 archive entries; both official v2.11.2 viewer
  templates packaged. The local viewer template contains the project marker
  once, after `app=kt(`.
- On a real 2.10.10 project, validation reports the same diagnostics as before
  the update. Normalization migrates its 167 comparison requirements; across
  60 random selection/point states, all 125 requirement lists that contain a
  comparison evaluate identically with the 2.10.14 evaluator on the original
  data and the 2.11.2 evaluator on the normalized data (7,500 checks).
- Dependency updates: `@modelcontextprotocol/sdk` 1.32.2, `@hono/node-server`
  override 2.1.11, `ts-json-schema-generator` 2.10.0 (generated schema
  unchanged). `npm audit` reports zero vulnerabilities.

Analysis and verification ran against a clean local clone of the deployment
repository, because the working copy contains untracked local files.
