# ICC Plus v2.11.2 codebase inventory

This inventory is generated from commit `fd308460ee9196777c651c6fa1d90eb494f4b67e`.
It is evidence for MCP model coverage; `src/generated/source-analysis.json` contains
the field-level occurrence map and UI strings.

## Coverage

- Audited authored code/text files: 308
- Creator TypeScript/Svelte files: 169
- Exact audited source bytes: 3586646
- Deployment files: 75
- Deployment bytes: 24921100
- Upstream third-party packages with license metadata: 209
- Declared model types: 62
- Unique model fields: 916
- Fields referenced by implementation code: 913
- Store functions: 212
- Exported store functions: 107
- Named source functions/methods: 2108
- Exported source functions: 256

## State engine functions

| Function | Visibility | Async | Evidence |
| --- | --- | --- | --- |
| `getSearchables` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:827` |
| `createCyoaPlusDB` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:835` |
| `getOldDB` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:860` |
| `getDB` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:869` |
| `delay` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:1116` |
| `buildAutoSave` | public | yes | `ICCPlus/src/lib/store/store.svelte.ts:1144` |
| `saveToSlot` | public | yes | `ICCPlus/src/lib/store/store.svelte.ts:1193` |
| `deleteSlot` | public | yes | `ICCPlus/src/lib/store/store.svelte.ts:1217` |
| `loadFromSlot` | public | yes | `ICCPlus/src/lib/store/store.svelte.ts:1241` |
| `initBuildSaves` | public | yes | `ICCPlus/src/lib/store/store.svelte.ts:1252` |
| `getSelectedObjectId` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:1296` |
| `getTimestamp` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:1376` |
| `getChoiceLabel` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:1388` |
| `getReqText` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:1401` |
| `getChoiceTitle` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:1492` |
| `checkInitId` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:1500` |
| `generateId` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:1504` |
| `objectWidthToNum` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:1521` |
| `widthToNum` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:1539` |
| `fixedWidth` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:1563` |
| `checkWordChange` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:1583` |
| `getCombinedRegex` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:1592` |
| `replaceText` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:1600` |
| `getStyling` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:1628` |
| `checkDupId` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:1720` |
| `checkPointEnable` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:1728` |
| `checkActivated` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:1746` |
| `getPriority` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:1756` |
| `evaluateNode` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:1769` |
| `getMoreValue` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:1786` |
| `checkReq` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:1841` |
| `checkRequirements` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:2041` |
| `wrapYoutubePlayer` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:2061` |
| `wrapAudioPlayer` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:2100` |
| `createAudioPlayer` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:2180` |
| `retryAudioPlayer` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:2193` |
| `bgmFadeIn` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:2204` |
| `bgmPlay` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:2205` |
| `playProc` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:2213` |
| `bgmFadeOut` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:2325` |
| `playBgm` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:2391` |
| `loadYouTubeAPI` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:2469` |
| `initYoutubePlayer` | public | yes | `ICCPlus/src/lib/store/store.svelte.ts:2482` |
| `base64ToArrayBuffer` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:2513` |
| `getCtx` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:2524` |
| `initSfx` | public | yes | `ICCPlus/src/lib/store/store.svelte.ts:2529` |
| `loadSfx` | public | yes | `ICCPlus/src/lib/store/store.svelte.ts:2543` |
| `playSfx` | public | yes | `ICCPlus/src/lib/store/store.svelte.ts:2551` |
| `playSfxOnSelect` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:2571` |
| `playSfxOnDeselect` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:2603` |
| `initStyling` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:2635` |
| `calcStackDiscount` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:2669` |
| `deleteDiscount` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:2680` |
| `emptyDiscount` | internal | yes | `ICCPlus/src/lib/store/store.svelte.ts:2704` |
| `fillDiscount` | internal | yes | `ICCPlus/src/lib/store/store.svelte.ts:2823` |
| `deselectDiscount` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:2938` |
| `selectDiscount` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:3091` |
| `expDiscount` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:3234` |
| `checkPoints` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:3252` |
| `checkAddons` | internal | yes | `ICCPlus/src/lib/store/store.svelte.ts:3586` |
| `setScoreValue` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:3618` |
| `cleanActivated` | public | yes | `ICCPlus/src/lib/store/store.svelte.ts:3675` |
| `deselectProc` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:3678` |
| `clearProc` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:3703` |
| `selectForceActivate` | internal | yes | `ICCPlus/src/lib/store/store.svelte.ts:4048` |
| `deselectTempActivate` | internal | yes | `ICCPlus/src/lib/store/store.svelte.ts:4119` |
| `deselectForceActivate` | internal | yes | `ICCPlus/src/lib/store/store.svelte.ts:4146` |
| `selectForceRandomActivate` | internal | yes | `ICCPlus/src/lib/store/store.svelte.ts:4215` |
| `removeCount` | internal | yes | `ICCPlus/src/lib/store/store.svelte.ts:4293` |
| `addCount` | internal | yes | `ICCPlus/src/lib/store/store.svelte.ts:4350` |
| `updateCount` | internal | yes | `ICCPlus/src/lib/store/store.svelte.ts:4418` |
| `deselectUpdateScore` | internal | yes | `ICCPlus/src/lib/store/store.svelte.ts:4468` |
| `selectUpdateScore` | public | yes | `ICCPlus/src/lib/store/store.svelte.ts:4892` |
| `registerPendingDeselect` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:5358` |
| `cancelPendingDeselect` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:5364` |
| `releasePendingDeselect` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:5375` |
| `registerPendingForcedDeselect` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:5379` |
| `releasePendingForcedDeselect` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:5401` |
| `cancelPendingForcedDeselect` | internal | yes | `ICCPlus/src/lib/store/store.svelte.ts:5423` |
| `registerPendingForcedSelection` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:5450` |
| `releasePendingForcedSelection` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:5476` |
| `cancelPendingForcedSelection` | internal | yes | `ICCPlus/src/lib/store/store.svelte.ts:5498` |
| `runDetachedChoiceTask` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:5518` |
| `isSameTempActivationRequest` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:5524` |
| `beginSelectionMutation` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:5534` |
| `waitForSelectionDelay` | internal | yes | `ICCPlus/src/lib/store/store.svelte.ts:5538` |
| `endSelectionMutation` | internal | yes | `ICCPlus/src/lib/store/store.svelte.ts:5551` |
| `activateTempChoices` | public | yes | `ICCPlus/src/lib/store/store.svelte.ts:5569` |
| `clearWordDialog` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:5669` |
| `clearImgDialog` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:5680` |
| `openWordDialog` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:5688` |
| `openImgDialog` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:5712` |
| `delayProc` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:5733` |
| `cancelDelayProc` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:5752` |
| `deselectDiscountOther` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:5757` |
| `selectDiscountOther` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:5802` |
| `deselectCalculateScore` | internal | yes | `ICCPlus/src/lib/store/store.svelte.ts:5847` |
| `selectCalculateScore` | internal | yes | `ICCPlus/src/lib/store/store.svelte.ts:5937` |
| `deselectActivateOther` | internal | yes | `ICCPlus/src/lib/store/store.svelte.ts:6011` |
| `selectActivateOther` | internal | yes | `ICCPlus/src/lib/store/store.svelte.ts:6147` |
| `selectDeactivateOther` | internal | yes | `ICCPlus/src/lib/store/store.svelte.ts:6216` |
| `deselectMissingReq` | internal | yes | `ICCPlus/src/lib/store/store.svelte.ts:6275` |
| `deselectModifyPoint` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:6322` |
| `selectModifyPoint` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:6492` |
| `setVariables` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:6580` |
| `addAllowedChoice` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:6603` |
| `deselectEffectProc` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:6638` |
| `selectEffectProc` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:6865` |
| `deselectHideContent` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:7051` |
| `selectHideContent` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:7097` |
| `selectScroll` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:7144` |
| `checkAddonDeselectable` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:7189` |
| `checkDeselectable` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:7219` |
| `checkSelectable` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:7228` |
| `addTempActivationRequest` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:7325` |
| `applyForcedActivation` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:7344` |
| `deselectObject` | public | yes | `ICCPlus/src/lib/store/store.svelte.ts:7357` |
| `selectObject` | public | yes | `ICCPlus/src/lib/store/store.svelte.ts:7577` |
| `selectedOneMore` | public | yes | `ICCPlus/src/lib/store/store.svelte.ts:7840` |
| `selectedOneLess` | public | yes | `ICCPlus/src/lib/store/store.svelte.ts:8173` |
| `updateScores` | internal | yes | `ICCPlus/src/lib/store/store.svelte.ts:8415` |
| `selectObjectL` | internal | yes | `ICCPlus/src/lib/store/store.svelte.ts:8676` |
| `selectedOneMoreL` | internal | yes | `ICCPlus/src/lib/store/store.svelte.ts:8969` |
| `selectedOneLessL` | internal | yes | `ICCPlus/src/lib/store/store.svelte.ts:9283` |
| `activateProc` | internal | yes | `ICCPlus/src/lib/store/store.svelte.ts:9336` |
| `loadActivated` | public | yes | `ICCPlus/src/lib/store/store.svelte.ts:9388` |
| `duplicateRow` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:9393` |
| `getDataURL` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:9675` |
| `isDataURL` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:9680` |
| `removeNulls` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:9970` |
| `initFilterStyling` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:9988` |
| `initPrivateStyling` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:10010` |
| `compareVersion` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:10161` |
| `migrateReq` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:10187` |
| `migrateComparison` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:10188` |
| `initializeApp` | public | yes | `ICCPlus/src/lib/store/store.svelte.ts:10248` |
| `waitForImagesToLoad` | public | yes | `ICCPlus/src/lib/store/store.svelte.ts:11228` |
| `forceEagerImageLoading` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:11240` |
| `waitForBorderImagesToLoad` | internal | yes | `ICCPlus/src/lib/store/store.svelte.ts:11250` |
| `waitForRenderFrames` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:11274` |
| `next` | internal | no | `ICCPlus/src/lib/store/store.svelte.ts:11277` |
| `findUnexportableImageUrls` | internal | yes | `ICCPlus/src/lib/store/store.svelte.ts:11285` |
| `downloadAsImage` | public | yes | `ICCPlus/src/lib/store/store.svelte.ts:11311` |
| `isMediaSupport` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:11474` |
| `toggleTheme` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:11485` |
| `applyTemplate` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:11528` |
| `revertTemplate` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:11537` |
| `applyWidth` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:11552` |
| `revertWidth` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:11563` |
| `applyCustomCSS` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:11579` |
| `hexToRgba` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:11600` |
| `closestByClassPrefix` | public | no | `ICCPlus/src/lib/store/store.svelte.ts:11611` |
| `getRows` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:52` |
| `getChoices` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:55` |
| `getBackpackRows` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:58` |
| `getBackpackChoices` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:61` |
| `getGroups` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:64` |
| `getPointTypes` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:67` |
| `getVariables` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:70` |
| `getWords` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:73` |
| `getGlobalRequirement` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:76` |
| `getDesignGroups` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:79` |
| `getSelectables` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:82` |
| `getBackpackSelectables` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:85` |
| `getChoicesAndVariables` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:88` |
| `getSoundEffects` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:91` |
| `autoSave` | public | yes | `ICCPlus/src/lib/store/editor.svelte.ts:95` |
| `getOldAutoSave` | internal | yes | `ICCPlus/src/lib/store/editor.svelte.ts:147` |
| `setOldSave` | internal | yes | `ICCPlus/src/lib/store/editor.svelte.ts:196` |
| `initStoreSaves` | public | yes | `ICCPlus/src/lib/store/editor.svelte.ts:214` |
| `getPointTypeLabel` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:266` |
| `getGroupLabel` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:273` |
| `getRowLabel` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:280` |
| `getGlobalReqLabel` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:290` |
| `getDesignLabel` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:297` |
| `getSfxLabel` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:304` |
| `getWordLabel` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:311` |
| `getChoiceAndVariableLabel` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:318` |
| `loadFromDisk` | public | yes | `ICCPlus/src/lib/store/editor.svelte.ts:335` |
| `exportData` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:427` |
| `importRequirement` | internal | no | `ICCPlus/src/lib/store/editor.svelte.ts:451` |
| `importChoice` | internal | no | `ICCPlus/src/lib/store/editor.svelte.ts:477` |
| `importData` | public | yes | `ICCPlus/src/lib/store/editor.svelte.ts:562` |
| `getMimeFromBlob` | internal | no | `ICCPlus/src/lib/store/editor.svelte.ts:1029` |
| `replaceFields` | internal | no | `ICCPlus/src/lib/store/editor.svelte.ts:1039` |
| `replaceImages` | internal | no | `ICCPlus/src/lib/store/editor.svelte.ts:1052` |
| `setShortcut` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:1132` |
| `getDate` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:1151` |
| `scrollToLastRow` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:1163` |
| `tryScroll` | internal | no | `ICCPlus/src/lib/store/editor.svelte.ts:1168` |
| `rgbToHex` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:1183` |
| `toggleAltMenu` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:1195` |
| `removeAnchor` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:1200` |
| `pasteObject` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:1211` |
| `clearClipboard` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:1342` |
| `copyObject` | internal | no | `ICCPlus/src/lib/store/editor.svelte.ts:1376` |
| `copyScores` | internal | no | `ICCPlus/src/lib/store/editor.svelte.ts:1395` |
| `pasteScore` | internal | no | `ICCPlus/src/lib/store/editor.svelte.ts:1412` |
| `copyAddons` | internal | no | `ICCPlus/src/lib/store/editor.svelte.ts:1427` |
| `pasteAddon` | internal | no | `ICCPlus/src/lib/store/editor.svelte.ts:1443` |
| `copyRequireds` | internal | no | `ICCPlus/src/lib/store/editor.svelte.ts:1486` |
| `pasteRequired` | internal | no | `ICCPlus/src/lib/store/editor.svelte.ts:1502` |
| `copyGroups` | internal | no | `ICCPlus/src/lib/store/editor.svelte.ts:1515` |
| `pasteGroup` | internal | no | `ICCPlus/src/lib/store/editor.svelte.ts:1530` |
| `copyDesignGroups` | internal | no | `ICCPlus/src/lib/store/editor.svelte.ts:1548` |
| `pasteDesignGroup` | internal | no | `ICCPlus/src/lib/store/editor.svelte.ts:1563` |
| `choiceContext` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:1581` |
| `requiredContext` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:1602` |
| `scoreContext` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:1623` |
| `addonContext` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:1644` |
| `groupContext` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:1665` |
| `dGroupContext` | public | no | `ICCPlus/src/lib/store/editor.svelte.ts:1682` |

## All named source functions and methods

| Symbol | Kind | Exported | Async | Evidence | Model fields |
| --- | --- | --- | --- | --- | ---: |
| `autoModeWatcher` | function | no | no | `ICCPlus/src/App.svelte:78` | 1 |
| `handleWheel` | function | no | no | `ICCPlus/src/App.svelte:120` | 2 |
| `handleTab` | function | no | no | `ICCPlus/src/lib/creator/AppCustomCSS.svelte:60` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppDesign.svelte:94` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppDesign.svelte:98` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppDesign.svelte:102` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppDesign.svelte:106` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppDesign.svelte:110` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppDesign.svelte:114` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppDesign.svelte:118` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppDesign.svelte:122` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppDesign.svelte:126` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppDesign.svelte:130` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppDesign.svelte:134` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppDesign.svelte:138` | 1 |
| `exportDesign` | function | no | no | `ICCPlus/src/lib/creator/AppDesign.svelte:188` | 5 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppFeature.svelte:67` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppFeature.svelte:71` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppFeature.svelte:75` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppFeature.svelte:79` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppFeature.svelte:83` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppFeature.svelte:87` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppFeature.svelte:91` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppFeature.svelte:95` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppFeature.svelte:99` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppFeature.svelte:103` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppFeature.svelte:107` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppFeature.svelte:111` | 1 |
| `saveProcess` | function | no | no | `ICCPlus/src/lib/creator/AppGlobalSettings.svelte:530` | 0 |
| `importFont` | function | no | yes | `ICCPlus/src/lib/creator/AppGlobalSettings.svelte:537` | 9 |
| `deleteFont` | function | no | no | `ICCPlus/src/lib/creator/AppGlobalSettings.svelte:615` | 3 |
| `objectWidthClass` | function | no | no | `ICCPlus/src/lib/creator/AppObject.svelte:42` | 8 |
| `handleDndConsider` | function | no | no | `ICCPlus/src/lib/creator/AppObjectList.svelte:63` | 0 |
| `handleDndFinalize` | function | no | no | `ICCPlus/src/lib/creator/AppObjectList.svelte:67` | 6 |
| `scrollToObject` | function | no | no | `ICCPlus/src/lib/creator/AppObjectList.svelte:85` | 6 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppObjectSettings.svelte:145` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppObjectSettings.svelte:149` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppObjectSettings.svelte:153` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppObjectSettings.svelte:157` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppObjectSettings.svelte:161` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppObjectSettings.svelte:165` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppObjectSettings.svelte:169` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppObjectSettings.svelte:173` | 1 |
| `removeInvalidStyles` | function | no | no | `ICCPlus/src/lib/creator/AppObjectSettings.svelte:228` | 11 |
| `checkPrivateDesign` | function | no | no | `ICCPlus/src/lib/creator/AppObjectSettings.svelte:261` | 9 |
| `exportDesign` | function | no | no | `ICCPlus/src/lib/creator/AppObjectSettings.svelte:272` | 4 |
| `copyToAnotherRow` | function | no | no | `ICCPlus/src/lib/creator/AppObjectSettings.svelte:291` | 25 |
| `cropChoice` | function | no | no | `ICCPlus/src/lib/creator/AppObjectSettings.svelte:378` | 6 |
| `beforeClose` | function | no | no | `ICCPlus/src/lib/creator/AppRequirement.svelte:188` | 1 |
| `addNewRequired` | function | no | no | `ICCPlus/src/lib/creator/AppRequirement.svelte:193` | 26 |
| `pasteRequired` | function | no | no | `ICCPlus/src/lib/creator/AppRequirement.svelte:246` | 8 |
| `createNewObject` | function | no | no | `ICCPlus/src/lib/creator/AppRow.svelte:211` | 29 |
| `objectWidthClass` | function | no | no | `ICCPlus/src/lib/creator/AppRow.svelte:246` | 6 |
| `handleDndConsider` | function | no | no | `ICCPlus/src/lib/creator/AppRowList.svelte:68` | 0 |
| `handleDndFinalize` | function | no | no | `ICCPlus/src/lib/creator/AppRowList.svelte:72` | 6 |
| `scrollToRow` | function | no | no | `ICCPlus/src/lib/creator/AppRowList.svelte:90` | 7 |
| `scrollToObject` | function | no | no | `ICCPlus/src/lib/creator/AppRowList.svelte:103` | 8 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppRowSettings.svelte:195` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppRowSettings.svelte:199` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppRowSettings.svelte:203` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppRowSettings.svelte:207` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppRowSettings.svelte:211` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppRowSettings.svelte:215` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppRowSettings.svelte:219` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppRowSettings.svelte:223` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppRowSettings.svelte:227` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppRowSettings.svelte:231` | 1 |
| `removeInvalidStyles` | function | no | no | `ICCPlus/src/lib/creator/AppRowSettings.svelte:284` | 6 |
| `checkPrivateDesign` | function | no | no | `ICCPlus/src/lib/creator/AppRowSettings.svelte:307` | 12 |
| `exportDesign` | function | no | no | `ICCPlus/src/lib/creator/AppRowSettings.svelte:320` | 5 |
| `sortObjects` | function | no | no | `ICCPlus/src/lib/creator/AppRowSettings.svelte:339` | 6 |
| `mergeRow` | function | no | no | `ICCPlus/src/lib/creator/AppRowSettings.svelte:378` | 5 |
| `copyObjects` | function | no | no | `ICCPlus/src/lib/creator/AppRowSettings.svelte:398` | 19 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/AppSaveLoad.svelte:145` | 0 |
| `beforeClosed` | function | no | no | `ICCPlus/src/lib/creator/AppSaveLoad.svelte:166` | 1 |
| `addImage` | function | no | no | `ICCPlus/src/lib/creator/AppSaveLoad.svelte:171` | 0 |
| `viewerImgSeparation` | function | no | no | `ICCPlus/src/lib/creator/AppSaveLoad.svelte:183` | 3 |
| `imageSeparation` | function | no | no | `ICCPlus/src/lib/creator/AppSaveLoad.svelte:201` | 20 |
| `exportZip` | function | no | no | `ICCPlus/src/lib/creator/AppSaveLoad.svelte:498` | 10 |
| `exportWithViewer` | function | no | yes | `ICCPlus/src/lib/creator/AppSaveLoad.svelte:530` | 26 |
| `getMime` | function | no | no | `ICCPlus/src/lib/creator/AppSaveLoad.svelte:652` | 2 |
| `getExt` | function | no | no | `ICCPlus/src/lib/creator/AppSaveLoad.svelte:658` | 0 |
| `loadApp` | function | no | yes | `ICCPlus/src/lib/creator/AppSaveLoad.svelte:668` | 5 |
| `loadAutoSave` | function | no | yes | `ICCPlus/src/lib/creator/AppSaveLoad.svelte:685` | 5 |
| `saveToDisk` | function | no | no | `ICCPlus/src/lib/creator/AppSaveLoad.svelte:702` | 7 |
| `saveApp` | function | no | no | `ICCPlus/src/lib/creator/AppSaveLoad.svelte:728` | 7 |
| `removeSave` | function | no | no | `ICCPlus/src/lib/creator/AppSaveLoad.svelte:755` | 1 |
| `getChoiceLabel` | function | no | no | `ICCPlus/src/lib/creator/AppSearchForm.svelte:111` | 2 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/CreatorMain.svelte:291` | 0 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/CreatorMain.svelte:297` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/CreatorMain.svelte:303` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/CreatorMain.svelte:309` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/CreatorMain.svelte:315` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/CreatorMain.svelte:322` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/CreatorMain.svelte:328` | 0 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/CreatorMain.svelte:334` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/CreatorMain.svelte:340` | 0 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/CreatorMain.svelte:346` | 1 |
| `rowContext` | function | no | no | `ICCPlus/src/lib/creator/CreatorMain.svelte:496` | 10 |
| `calTime` | function | no | no | `ICCPlus/src/lib/creator/CreatorMain.svelte:516` | 0 |
| `cloneRow` | function | no | no | `ICCPlus/src/lib/creator/CreatorMain.svelte:526` | 29 |
| `createNewRow` | function | no | no | `ICCPlus/src/lib/creator/CreatorMain.svelte:641` | 38 |
| `copyRow` | function | no | no | `ICCPlus/src/lib/creator/CreatorMain.svelte:707` | 5 |
| `pasteAction` | function | no | no | `ICCPlus/src/lib/creator/CreatorMain.svelte:715` | 1 |
| `pasteRow` | function | no | no | `ICCPlus/src/lib/creator/CreatorMain.svelte:721` | 32 |
| `deleteRow` | function | no | no | `ICCPlus/src/lib/creator/CreatorMain.svelte:858` | 22 |
| `deleteProc` | function | no | no | `ICCPlus/src/lib/creator/CreatorMain.svelte:859` | 17 |
| `moveRowUp` | function | no | no | `ICCPlus/src/lib/creator/CreatorMain.svelte:934` | 3 |
| `moveRowDown` | function | no | no | `ICCPlus/src/lib/creator/CreatorMain.svelte:942` | 3 |
| `rowWidthClass` | function | no | no | `ICCPlus/src/lib/creator/CreatorMain.svelte:950` | 4 |
| `handlePlayButton` | function | no | no | `ICCPlus/src/lib/creator/CreatorMain.svelte:956` | 5 |
| `handleStopButton` | function | no | no | `ICCPlus/src/lib/creator/CreatorMain.svelte:1001` | 3 |
| `handleMuteButton` | function | no | no | `ICCPlus/src/lib/creator/CreatorMain.svelte:1016` | 2 |
| `handlePlaybarDown` | function | no | no | `ICCPlus/src/lib/creator/CreatorMain.svelte:1029` | 2 |
| `handlePlaybarUp` | function | no | no | `ICCPlus/src/lib/creator/CreatorMain.svelte:1037` | 4 |
| `handleVolumebarDown` | function | no | no | `ICCPlus/src/lib/creator/CreatorMain.svelte:1049` | 0 |
| `handleVolumebarUp` | function | no | no | `ICCPlus/src/lib/creator/CreatorMain.svelte:1053` | 3 |
| `beforeClose` | function | no | no | `ICCPlus/src/lib/creator/DlgCommon.svelte:61` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/EditObject.svelte:1728` | 0 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/EditObject.svelte:1732` | 0 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/EditObject.svelte:1736` | 3 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/EditObject.svelte:1740` | 0 |
| `contextAction` | property-arrow | no | no | `ICCPlus/src/lib/creator/EditObject.svelte:1741` | 2 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/EditObject.svelte:1745` | 0 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/EditObject.svelte:1750` | 0 |
| `contextAction` | property-arrow | no | no | `ICCPlus/src/lib/creator/EditObject.svelte:1751` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/EditObject.svelte:1755` | 0 |
| `contextAction` | property-arrow | no | no | `ICCPlus/src/lib/creator/EditObject.svelte:1756` | 2 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/EditObject.svelte:1760` | 4 |
| `contextAction` | property-arrow | no | no | `ICCPlus/src/lib/creator/EditObject.svelte:1761` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/EditObject.svelte:1765` | 2 |
| `contextAction` | property-arrow | no | no | `ICCPlus/src/lib/creator/EditObject.svelte:1766` | 1 |
| `changeObjectId` | function | no | no | `ICCPlus/src/lib/creator/EditObject.svelte:1857` | 9 |
| `createNewAddon` | function | no | no | `ICCPlus/src/lib/creator/EditObject.svelte:1894` | 23 |
| `createNewScore` | function | no | no | `ICCPlus/src/lib/creator/EditObject.svelte:1912` | 14 |
| `cloneObject` | function | no | no | `ICCPlus/src/lib/creator/EditObject.svelte:1926` | 25 |
| `deleteGroup` | function | no | no | `ICCPlus/src/lib/creator/EditObject.svelte:2017` | 7 |
| `deleteDesignGroup` | function | no | no | `ICCPlus/src/lib/creator/EditObject.svelte:2028` | 5 |
| `deleteObject` | function | no | no | `ICCPlus/src/lib/creator/EditObject.svelte:2039` | 24 |
| `deleteProc` | function | no | no | `ICCPlus/src/lib/creator/EditObject.svelte:2040` | 19 |
| `deleteAddon` | function | no | no | `ICCPlus/src/lib/creator/EditObject.svelte:2113` | 6 |
| `moveChoiceLeft` | function | no | no | `ICCPlus/src/lib/creator/EditObject.svelte:2131` | 3 |
| `moveChoiceRight` | function | no | no | `ICCPlus/src/lib/creator/EditObject.svelte:2139` | 3 |
| `objectWidthClass` | function | no | no | `ICCPlus/src/lib/creator/EditObject.svelte:2147` | 8 |
| `toggleAutoActive` | function | no | no | `ICCPlus/src/lib/creator/EditObject.svelte:2170` | 16 |
| `toggleActive` | function | no | yes | `ICCPlus/src/lib/creator/EditObject.svelte:2196` | 9 |
| `copyTooltip` | function | no | no | `ICCPlus/src/lib/creator/EditObject.svelte:2221` | 5 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/EditRow.svelte:327` | 0 |
| `contextAction` | property-arrow | no | no | `ICCPlus/src/lib/creator/EditRow.svelte:328` | 2 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/EditRow.svelte:332` | 2 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/EditRow.svelte:336` | 2 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/EditRow.svelte:340` | 4 |
| `contextAction` | property-arrow | no | no | `ICCPlus/src/lib/creator/EditRow.svelte:341` | 0 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/EditRow.svelte:345` | 2 |
| `changeRowId` | function | no | no | `ICCPlus/src/lib/creator/EditRow.svelte:398` | 7 |
| `createNewObject` | function | no | no | `ICCPlus/src/lib/creator/EditRow.svelte:429` | 29 |
| `createNewObjects` | function | no | no | `ICCPlus/src/lib/creator/EditRow.svelte:464` | 0 |
| `reqContext` | function | no | no | `ICCPlus/src/lib/creator/EditRow.svelte:470` | 11 |
| `copyRequireds` | function | no | no | `ICCPlus/src/lib/creator/EditRow.svelte:490` | 8 |
| `pasteRequired` | function | no | no | `ICCPlus/src/lib/creator/EditRow.svelte:506` | 6 |
| `cloneRow` | function | no | no | `ICCPlus/src/lib/creator/Features/AppBackpack.svelte:94` | 29 |
| `createNewRow` | function | no | no | `ICCPlus/src/lib/creator/Features/AppBackpack.svelte:209` | 34 |
| `deleteRow` | function | no | no | `ICCPlus/src/lib/creator/Features/AppBackpack.svelte:280` | 23 |
| `deleteProc` | function | no | no | `ICCPlus/src/lib/creator/Features/AppBackpack.svelte:281` | 18 |
| `moveRowUp` | function | no | no | `ICCPlus/src/lib/creator/Features/AppBackpack.svelte:357` | 3 |
| `moveRowDown` | function | no | no | `ICCPlus/src/lib/creator/Features/AppBackpack.svelte:365` | 3 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppCategories.svelte:113` | 1 |
| `beforeClosed` | function | no | no | `ICCPlus/src/lib/creator/Features/AppCategories.svelte:178` | 2 |
| `switchDesign` | function | no | no | `ICCPlus/src/lib/creator/Features/AppCategories.svelte:184` | 2 |
| `createNewCategory` | function | no | no | `ICCPlus/src/lib/creator/Features/AppCategories.svelte:195` | 10 |
| `clearCategory` | function | no | no | `ICCPlus/src/lib/creator/Features/AppCategories.svelte:213` | 2 |
| `deleteCategory` | function | no | no | `ICCPlus/src/lib/creator/Features/AppCategories.svelte:221` | 24 |
| `point` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppCategories.svelte:234` | 3 |
| `variable` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppCategories.svelte:235` | 3 |
| `group` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppCategories.svelte:236` | 3 |
| `word` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppCategories.svelte:237` | 3 |
| `rDesign` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppCategories.svelte:238` | 3 |
| `cDesign` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppCategories.svelte:242` | 3 |
| `globalReq` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppCategories.svelte:246` | 3 |
| `editName` | function | no | no | `ICCPlus/src/lib/creator/Features/AppCategories.svelte:261` | 6 |
| `enterCategory` | function | no | no | `ICCPlus/src/lib/creator/Features/AppCategories.svelte:281` | 2 |
| `getTextContent` | function | no | no | `ICCPlus/src/lib/creator/Features/AppDefaults.svelte:348` | 0 |
| `idToTitle` | function | no | no | `ICCPlus/src/lib/creator/Features/AppDefaults.svelte:355` | 10 |
| `rowCount` | arrow | no | no | `ICCPlus/src/lib/creator/Features/AppDesignGroups.svelte:155` | 0 |
| `getScrollElement` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppDesignGroups.svelte:159` | 0 |
| `estimateSize` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppDesignGroups.svelte:160` | 0 |
| `measureElement` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppDesignGroups.svelte:162` | 0 |
| `getScrollElement` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppDesignGroups.svelte:172` | 0 |
| `estimateSize` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppDesignGroups.svelte:173` | 0 |
| `measureElement` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppDesignGroups.svelte:174` | 0 |
| `observeResize` | function | no | no | `ICCPlus/src/lib/creator/Features/AppDesignGroups.svelte:178` | 1 |
| `destroy` | method | no | no | `ICCPlus/src/lib/creator/Features/AppDesignGroups.svelte:186` | 0 |
| `changeDesignId` | function | no | no | `ICCPlus/src/lib/creator/Features/AppDesignGroups.svelte:192` | 7 |
| `cloneDesign` | function | no | no | `ICCPlus/src/lib/creator/Features/AppDesignGroups.svelte:226` | 8 |
| `createNewDesignGroup` | function | no | no | `ICCPlus/src/lib/creator/Features/AppDesignGroups.svelte:262` | 10 |
| `deleteDesign` | function | no | no | `ICCPlus/src/lib/creator/Features/AppDesignGroups.svelte:285` | 8 |
| `moveDesignUp` | function | no | no | `ICCPlus/src/lib/creator/Features/AppDesignGroups.svelte:326` | 0 |
| `moveDesignDown` | function | no | no | `ICCPlus/src/lib/creator/Features/AppDesignGroups.svelte:334` | 1 |
| `releaseGroupElement` | function | no | no | `ICCPlus/src/lib/creator/Features/AppDesignGroups.svelte:342` | 3 |
| `setGroupElement` | function | no | no | `ICCPlus/src/lib/creator/Features/AppDesignGroups.svelte:352` | 3 |
| `releaseRowElement` | function | no | no | `ICCPlus/src/lib/creator/Features/AppDesignGroups.svelte:360` | 3 |
| `setRowElement` | function | no | no | `ICCPlus/src/lib/creator/Features/AppDesignGroups.svelte:370` | 3 |
| `releaseChoiceElement` | function | no | no | `ICCPlus/src/lib/creator/Features/AppDesignGroups.svelte:378` | 3 |
| `setChoiceElement` | function | no | no | `ICCPlus/src/lib/creator/Features/AppDesignGroups.svelte:389` | 3 |
| `getCategoryLabel` | function | no | no | `ICCPlus/src/lib/creator/Features/AppDesignGroups.svelte:398` | 5 |
| `swapCategory` | function | no | no | `ICCPlus/src/lib/creator/Features/AppDesignGroups.svelte:406` | 6 |
| `rowCount` | arrow | no | no | `ICCPlus/src/lib/creator/Features/AppGlobalRequirements.svelte:165` | 0 |
| `getScrollElement` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppGlobalRequirements.svelte:169` | 0 |
| `estimateSize` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppGlobalRequirements.svelte:170` | 0 |
| `measureElement` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppGlobalRequirements.svelte:172` | 0 |
| `getScrollElement` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppGlobalRequirements.svelte:182` | 0 |
| `estimateSize` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppGlobalRequirements.svelte:183` | 0 |
| `measureElement` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppGlobalRequirements.svelte:184` | 0 |
| `observeResize` | function | no | no | `ICCPlus/src/lib/creator/Features/AppGlobalRequirements.svelte:188` | 1 |
| `destroy` | method | no | no | `ICCPlus/src/lib/creator/Features/AppGlobalRequirements.svelte:196` | 0 |
| `changeReqId` | function | no | no | `ICCPlus/src/lib/creator/Features/AppGlobalRequirements.svelte:202` | 2 |
| `cloneReq` | function | no | no | `ICCPlus/src/lib/creator/Features/AppGlobalRequirements.svelte:215` | 4 |
| `createNewGlobalReq` | function | no | no | `ICCPlus/src/lib/creator/Features/AppGlobalRequirements.svelte:234` | 8 |
| `deleteReq` | function | no | no | `ICCPlus/src/lib/creator/Features/AppGlobalRequirements.svelte:255` | 4 |
| `moveReqUp` | function | no | no | `ICCPlus/src/lib/creator/Features/AppGlobalRequirements.svelte:266` | 2 |
| `moveReqDown` | function | no | no | `ICCPlus/src/lib/creator/Features/AppGlobalRequirements.svelte:274` | 2 |
| `getCategoryLabel` | function | no | no | `ICCPlus/src/lib/creator/Features/AppGlobalRequirements.svelte:282` | 2 |
| `swapCategory` | function | no | no | `ICCPlus/src/lib/creator/Features/AppGlobalRequirements.svelte:290` | 8 |
| `rowCount` | arrow | no | no | `ICCPlus/src/lib/creator/Features/AppGroups.svelte:135` | 0 |
| `getScrollElement` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppGroups.svelte:139` | 0 |
| `estimateSize` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppGroups.svelte:140` | 0 |
| `measureElement` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppGroups.svelte:142` | 0 |
| `getScrollElement` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppGroups.svelte:152` | 0 |
| `estimateSize` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppGroups.svelte:153` | 0 |
| `measureElement` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppGroups.svelte:154` | 0 |
| `observeResize` | function | no | no | `ICCPlus/src/lib/creator/Features/AppGroups.svelte:158` | 1 |
| `destroy` | method | no | no | `ICCPlus/src/lib/creator/Features/AppGroups.svelte:166` | 0 |
| `changeGroupId` | function | no | no | `ICCPlus/src/lib/creator/Features/AppGroups.svelte:172` | 10 |
| `createNewGroup` | function | no | no | `ICCPlus/src/lib/creator/Features/AppGroups.svelte:213` | 10 |
| `cloneGroup` | function | no | no | `ICCPlus/src/lib/creator/Features/AppGroups.svelte:232` | 9 |
| `deleteGroup` | function | no | no | `ICCPlus/src/lib/creator/Features/AppGroups.svelte:265` | 9 |
| `moveGroupUp` | function | no | no | `ICCPlus/src/lib/creator/Features/AppGroups.svelte:292` | 3 |
| `moveGroupDown` | function | no | no | `ICCPlus/src/lib/creator/Features/AppGroups.svelte:300` | 3 |
| `releaseChoiceElement` | function | no | no | `ICCPlus/src/lib/creator/Features/AppGroups.svelte:308` | 6 |
| `releaseRowElement` | function | no | no | `ICCPlus/src/lib/creator/Features/AppGroups.svelte:325` | 7 |
| `setChoiceElement` | function | no | no | `ICCPlus/src/lib/creator/Features/AppGroups.svelte:341` | 4 |
| `setRowElement` | function | no | no | `ICCPlus/src/lib/creator/Features/AppGroups.svelte:350` | 9 |
| `getCategoryLabel` | function | no | no | `ICCPlus/src/lib/creator/Features/AppGroups.svelte:378` | 2 |
| `swapCategory` | function | no | no | `ICCPlus/src/lib/creator/Features/AppGroups.svelte:386` | 8 |
| `escapeCsv` | function | no | no | `ICCPlus/src/lib/creator/Features/AppIdSearch.svelte:71` | 0 |
| `exportAsCsv` | function | no | no | `ICCPlus/src/lib/creator/Features/AppIdSearch.svelte:85` | 14 |
| `removeParagraph` | function | no | no | `ICCPlus/src/lib/creator/Features/AppIdSearch.svelte:124` | 0 |
| `pointCount` | arrow | no | no | `ICCPlus/src/lib/creator/Features/AppPoints.svelte:236` | 0 |
| `getScrollElement` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppPoints.svelte:240` | 0 |
| `estimateSize` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppPoints.svelte:241` | 0 |
| `measureElement` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppPoints.svelte:243` | 0 |
| `getScrollElement` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppPoints.svelte:252` | 0 |
| `estimateSize` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppPoints.svelte:253` | 0 |
| `measureElement` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppPoints.svelte:254` | 0 |
| `observeResize` | function | no | no | `ICCPlus/src/lib/creator/Features/AppPoints.svelte:258` | 1 |
| `destroy` | method | no | no | `ICCPlus/src/lib/creator/Features/AppPoints.svelte:266` | 0 |
| `changePointId` | function | no | no | `ICCPlus/src/lib/creator/Features/AppPoints.svelte:272` | 9 |
| `clonePointType` | function | no | no | `ICCPlus/src/lib/creator/Features/AppPoints.svelte:315` | 5 |
| `createNewPointType` | function | no | no | `ICCPlus/src/lib/creator/Features/AppPoints.svelte:330` | 12 |
| `deletePointType` | function | no | no | `ICCPlus/src/lib/creator/Features/AppPoints.svelte:352` | 5 |
| `movePointTypeUp` | function | no | no | `ICCPlus/src/lib/creator/Features/AppPoints.svelte:360` | 3 |
| `movePointTypeDown` | function | no | no | `ICCPlus/src/lib/creator/Features/AppPoints.svelte:368` | 3 |
| `getCategoryLabel` | function | no | no | `ICCPlus/src/lib/creator/Features/AppPoints.svelte:376` | 2 |
| `swapCategory` | function | no | no | `ICCPlus/src/lib/creator/Features/AppPoints.svelte:384` | 8 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppPrivateDesign.svelte:91` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppPrivateDesign.svelte:95` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppPrivateDesign.svelte:99` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppPrivateDesign.svelte:103` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppPrivateDesign.svelte:107` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppPrivateDesign.svelte:111` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppPrivateDesign.svelte:115` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppPrivateDesign.svelte:119` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppPrivateDesign.svelte:123` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppPrivateDesign.svelte:127` | 1 |
| `removeInvalidStyles` | function | no | no | `ICCPlus/src/lib/creator/Features/AppPrivateDesign.svelte:168` | 11 |
| `checkPrivateDesign` | function | no | no | `ICCPlus/src/lib/creator/Features/AppPrivateDesign.svelte:204` | 13 |
| `exportDesign` | function | no | no | `ICCPlus/src/lib/creator/Features/AppPrivateDesign.svelte:219` | 5 |
| `rowCount` | arrow | no | no | `ICCPlus/src/lib/creator/Features/AppSoundEffects.svelte:179` | 0 |
| `getScrollElement` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppSoundEffects.svelte:184` | 0 |
| `estimateSize` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppSoundEffects.svelte:185` | 0 |
| `measureElement` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppSoundEffects.svelte:187` | 0 |
| `getScrollElement` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppSoundEffects.svelte:194` | 0 |
| `estimateSize` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppSoundEffects.svelte:195` | 0 |
| `measureElement` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppSoundEffects.svelte:196` | 0 |
| `observeResize` | function | no | no | `ICCPlus/src/lib/creator/Features/AppSoundEffects.svelte:200` | 1 |
| `destroy` | method | no | no | `ICCPlus/src/lib/creator/Features/AppSoundEffects.svelte:208` | 0 |
| `changeSfxId` | function | no | no | `ICCPlus/src/lib/creator/Features/AppSoundEffects.svelte:214` | 1 |
| `uploadNewSfx` | function | no | no | `ICCPlus/src/lib/creator/Features/AppSoundEffects.svelte:233` | 16 |
| `deleteSfx` | function | no | no | `ICCPlus/src/lib/creator/Features/AppSoundEffects.svelte:274` | 4 |
| `moveSfxUp` | function | no | no | `ICCPlus/src/lib/creator/Features/AppSoundEffects.svelte:284` | 2 |
| `moveSfxDown` | function | no | no | `ICCPlus/src/lib/creator/Features/AppSoundEffects.svelte:292` | 2 |
| `onSliderUp` | function | no | no | `ICCPlus/src/lib/creator/Features/AppSoundEffects.svelte:300` | 1 |
| `getFileSize` | function | no | no | `ICCPlus/src/lib/creator/Features/AppSoundEffects.svelte:304` | 0 |
| `cleanAllStyle` | function | no | no | `ICCPlus/src/lib/creator/Features/AppSymbols.svelte:62` | 18 |
| `compressAllImages` | function | no | yes | `ICCPlus/src/lib/creator/Features/AppSymbols.svelte:128` | 7 |
| `compressImage` | function | no | no | `ICCPlus/src/lib/creator/Features/AppSymbols.svelte:192` | 2 |
| `compress` | arrow | no | no | `ICCPlus/src/lib/creator/Features/AppSymbols.svelte:214` | 1 |
| `changeStyling` | function | no | no | `ICCPlus/src/lib/creator/Features/AppTemplates.svelte:1648` | 2 |
| `rowCount` | arrow | no | no | `ICCPlus/src/lib/creator/Features/AppVariables.svelte:125` | 0 |
| `getScrollElement` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppVariables.svelte:129` | 0 |
| `estimateSize` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppVariables.svelte:130` | 0 |
| `measureElement` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppVariables.svelte:132` | 0 |
| `getScrollElement` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppVariables.svelte:142` | 0 |
| `estimateSize` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppVariables.svelte:143` | 0 |
| `measureElement` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppVariables.svelte:144` | 0 |
| `observeResize` | function | no | no | `ICCPlus/src/lib/creator/Features/AppVariables.svelte:148` | 1 |
| `destroy` | method | no | no | `ICCPlus/src/lib/creator/Features/AppVariables.svelte:156` | 0 |
| `changeVariableId` | function | no | no | `ICCPlus/src/lib/creator/Features/AppVariables.svelte:162` | 2 |
| `createNewVariable` | function | no | no | `ICCPlus/src/lib/creator/Features/AppVariables.svelte:175` | 7 |
| `deleteVariable` | function | no | no | `ICCPlus/src/lib/creator/Features/AppVariables.svelte:186` | 5 |
| `moveVariableUp` | function | no | no | `ICCPlus/src/lib/creator/Features/AppVariables.svelte:195` | 3 |
| `moveVariableDown` | function | no | no | `ICCPlus/src/lib/creator/Features/AppVariables.svelte:203` | 3 |
| `getCategoryLabel` | function | no | no | `ICCPlus/src/lib/creator/Features/AppVariables.svelte:211` | 2 |
| `swapCategory` | function | no | no | `ICCPlus/src/lib/creator/Features/AppVariables.svelte:219` | 8 |
| `rowCount` | arrow | no | no | `ICCPlus/src/lib/creator/Features/AppWords.svelte:125` | 0 |
| `getScrollElement` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppWords.svelte:129` | 0 |
| `estimateSize` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppWords.svelte:130` | 0 |
| `measureElement` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppWords.svelte:132` | 0 |
| `getScrollElement` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppWords.svelte:142` | 0 |
| `estimateSize` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppWords.svelte:143` | 0 |
| `measureElement` | property-arrow | no | no | `ICCPlus/src/lib/creator/Features/AppWords.svelte:144` | 0 |
| `observeResize` | function | no | no | `ICCPlus/src/lib/creator/Features/AppWords.svelte:148` | 1 |
| `destroy` | method | no | no | `ICCPlus/src/lib/creator/Features/AppWords.svelte:156` | 0 |
| `changeWordId` | function | no | no | `ICCPlus/src/lib/creator/Features/AppWords.svelte:162` | 2 |
| `createNewWord` | function | no | no | `ICCPlus/src/lib/creator/Features/AppWords.svelte:175` | 7 |
| `deleteWord` | function | no | no | `ICCPlus/src/lib/creator/Features/AppWords.svelte:186` | 5 |
| `moveWordUp` | function | no | no | `ICCPlus/src/lib/creator/Features/AppWords.svelte:195` | 3 |
| `moveWordDown` | function | no | no | `ICCPlus/src/lib/creator/Features/AppWords.svelte:203` | 3 |
| `getCategoryLabel` | function | no | no | `ICCPlus/src/lib/creator/Features/AppWords.svelte:211` | 2 |
| `swapCategory` | function | no | no | `ICCPlus/src/lib/creator/Features/AppWords.svelte:219` | 8 |
| `copyAddon` | function | no | no | `ICCPlus/src/lib/creator/Object/EditAddon.svelte:1611` | 4 |
| `moveAddonUp` | function | no | no | `ICCPlus/src/lib/creator/Object/EditAddon.svelte:1619` | 3 |
| `moveAddonDown` | function | no | no | `ICCPlus/src/lib/creator/Object/EditAddon.svelte:1625` | 3 |
| `toggleSelectable` | function | no | no | `ICCPlus/src/lib/creator/Object/EditAddon.svelte:1631` | 11 |
| `createNewScore` | function | no | no | `ICCPlus/src/lib/creator/Object/EditAddon.svelte:1658` | 13 |
| `changeAddonId` | function | no | no | `ICCPlus/src/lib/creator/Object/EditAddon.svelte:1672` | 3 |
| `deleteGroup` | function | no | no | `ICCPlus/src/lib/creator/Object/EditAddon.svelte:1685` | 6 |
| `getGroupLabel` | function | no | no | `ICCPlus/src/lib/creator/Object/EditDesignGroup.svelte:22` | 3 |
| `setGroupElement` | function | no | no | `ICCPlus/src/lib/creator/Object/EditDesignGroup.svelte:30` | 4 |
| `releaseGroupElement` | function | no | no | `ICCPlus/src/lib/creator/Object/EditDesignGroup.svelte:39` | 4 |
| `getGroupLabel` | function | no | no | `ICCPlus/src/lib/creator/Object/EditGroup.svelte:22` | 3 |
| `setGroupElement` | function | no | no | `ICCPlus/src/lib/creator/Object/EditGroup.svelte:30` | 4 |
| `releaseGroupElement` | function | no | no | `ICCPlus/src/lib/creator/Object/EditGroup.svelte:39` | 4 |
| `setGroupElement` | function | no | no | `ICCPlus/src/lib/creator/Object/EditInnerReq.svelte:289` | 3 |
| `setRowElement` | function | no | no | `ICCPlus/src/lib/creator/Object/EditInnerReq.svelte:299` | 3 |
| `deleteInnerReq` | function | no | no | `ICCPlus/src/lib/creator/Object/EditInnerReq.svelte:309` | 3 |
| `getOptions` | function | no | no | `ICCPlus/src/lib/creator/Object/EditInnerReq.svelte:315` | 1 |
| `getLabel` | function | no | no | `ICCPlus/src/lib/creator/Object/EditInnerReq.svelte:333` | 1 |
| `copyRequirement` | function | no | no | `ICCPlus/src/lib/creator/Object/EditRequired.svelte:100` | 5 |
| `deleteInnerReq` | function | no | no | `ICCPlus/src/lib/creator/Object/EditRequired.svelte:108` | 4 |
| `moveReqLeft` | function | no | no | `ICCPlus/src/lib/creator/Object/EditRequired.svelte:115` | 3 |
| `moveReqRight` | function | no | no | `ICCPlus/src/lib/creator/Object/EditRequired.svelte:121` | 3 |
| `moveScoreDown` | function | no | no | `ICCPlus/src/lib/creator/Object/EditScore.svelte:262` | 2 |
| `moveScoreUp` | function | no | no | `ICCPlus/src/lib/creator/Object/EditScore.svelte:268` | 2 |
| `copyScore` | function | no | no | `ICCPlus/src/lib/creator/Object/EditScore.svelte:274` | 4 |
| `getPointTypeLabel` | function | no | no | `ICCPlus/src/lib/creator/Object/EditScore.svelte:285` | 3 |
| `changePointType` | function | no | no | `ICCPlus/src/lib/creator/Object/EditScore.svelte:293` | 6 |
| `handlePanelActivate` | function | no | no | `ICCPlus/src/lib/custom/accordion/Accordion.svelte:99` | 1 |
| `handlePanelOpening` | function | no | no | `ICCPlus/src/lib/custom/accordion/Accordion.svelte:122` | 2 |
| `getElement` | function | yes | no | `ICCPlus/src/lib/custom/accordion/Accordion.svelte:141` | 1 |
| `handleClick` | function | no | no | `ICCPlus/src/lib/custom/accordion/Header.svelte:120` | 0 |
| `handleKeyDown` | function | no | no | `ICCPlus/src/lib/custom/accordion/Header.svelte:128` | 0 |
| `addClass` | function | no | no | `ICCPlus/src/lib/custom/accordion/Header.svelte:136` | 0 |
| `removeClass` | function | no | no | `ICCPlus/src/lib/custom/accordion/Header.svelte:142` | 0 |
| `addStyle` | function | no | no | `ICCPlus/src/lib/custom/accordion/Header.svelte:148` | 2 |
| `getElement` | function | yes | no | `ICCPlus/src/lib/custom/accordion/Header.svelte:158` | 1 |
| `handleHeaderActivate` | function | no | no | `ICCPlus/src/lib/custom/accordion/Panel.svelte:224` | 0 |
| `isOpen` | function | yes | no | `ICCPlus/src/lib/custom/accordion/Panel.svelte:237` | 2 |
| `setOpen` | function | yes | no | `ICCPlus/src/lib/custom/accordion/Panel.svelte:241` | 2 |
| `getElement` | function | yes | no | `ICCPlus/src/lib/custom/accordion/Panel.svelte:245` | 1 |
| `performSearch` | function | no | yes | `ICCPlus/src/lib/custom/autocomplete/Autocomplete.svelte:484` | 2 |
| `selectOption` | function | no | no | `ICCPlus/src/lib/custom/autocomplete/Autocomplete.svelte:513` | 4 |
| `deselectOption` | function | no | no | `ICCPlus/src/lib/custom/autocomplete/Autocomplete.svelte:553` | 4 |
| `toggleOption` | function | no | no | `ICCPlus/src/lib/custom/autocomplete/Autocomplete.svelte:578` | 2 |
| `isInViewport` | function | no | no | `ICCPlus/src/lib/custom/autocomplete/Autocomplete.svelte:594` | 2 |
| `getActiveMenuItems` | function | no | no | `ICCPlus/src/lib/custom/autocomplete/Autocomplete.svelte:606` | 1 |
| `handleTextfieldKeydown` | function | no | no | `ICCPlus/src/lib/custom/autocomplete/Autocomplete.svelte:615` | 2 |
| `handleElementBlur` | function | no | yes | `ICCPlus/src/lib/custom/autocomplete/Autocomplete.svelte:664` | 2 |
| `isInputFocused` | function | no | no | `ICCPlus/src/lib/custom/autocomplete/Autocomplete.svelte:701` | 1 |
| `focus` | function | yes | no | `ICCPlus/src/lib/custom/autocomplete/Autocomplete.svelte:712` | 2 |
| `blur` | function | yes | no | `ICCPlus/src/lib/custom/autocomplete/Autocomplete.svelte:724` | 4 |
| `getElement` | function | yes | no | `ICCPlus/src/lib/custom/autocomplete/Autocomplete.svelte:740` | 1 |
| `isExpanded` | function | yes | no | `ICCPlus/src/lib/custom/autocomplete/Autocomplete.svelte:744` | 1 |
| `selectAll` | function | no | no | `ICCPlus/src/lib/custom/autocomplete/Autocomplete.svelte:748` | 6 |
| `selectProc` | function | no | no | `ICCPlus/src/lib/custom/autocomplete/Autocomplete.svelte:749` | 0 |
| `handleScroll` | function | no | no | `ICCPlus/src/lib/custom/autocomplete/Autocomplete.svelte:779` | 0 |
| `getLabel` | function | no | no | `ICCPlus/src/lib/custom/autocomplete/Autocomplete.svelte:786` | 0 |
| `handleAutocompleteSelected` | function | no | no | `ICCPlus/src/lib/custom/chip-input/ChipInput.svelte:350` | 2 |
| `handleInputKeydown` | function | no | no | `ICCPlus/src/lib/custom/chip-input/ChipInput.svelte:372` | 1 |
| `handleAutocompleteFocusout` | function | no | no | `ICCPlus/src/lib/custom/chip-input/ChipInput.svelte:397` | 1 |
| `handleChipInteraction` | function | no | no | `ICCPlus/src/lib/custom/chip-input/ChipInput.svelte:424` | 2 |
| `handleChipRemoval` | function | no | no | `ICCPlus/src/lib/custom/chip-input/ChipInput.svelte:434` | 0 |
| `focus` | function | yes | no | `ICCPlus/src/lib/custom/chip-input/ChipInput.svelte:438` | 1 |
| `blur` | function | yes | no | `ICCPlus/src/lib/custom/chip-input/ChipInput.svelte:442` | 2 |
| `getElement` | function | yes | no | `ICCPlus/src/lib/custom/chip-input/ChipInput.svelte:446` | 1 |
| `setSelectedText` | function | no | no | `ICCPlus/src/lib/custom/select/Option.svelte:57` | 0 |
| `getElement` | function | yes | no | `ICCPlus/src/lib/custom/select/Option.svelte:63` | 1 |
| `uninitializedValue` | arrow | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:289` | 0 |
| `isUninitializedValue` | function | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:290` | 1 |
| `setSelectedText` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:629` | 1 |
| `isSelectAnchorFocused` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:632` | 0 |
| `openMenu` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:638` | 0 |
| `closeMenu` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:641` | 0 |
| `getAnchorElement` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:644` | 0 |
| `setMenuAnchorElement` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:645` | 1 |
| `setMenuAnchorCorner` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:648` | 1 |
| `setMenuWrapFocus` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:651` | 1 |
| `getSelectedIndex` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:654` | 0 |
| `setSelectedIndex` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:655` | 2 |
| `focusMenuItemAtIndex` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:661` | 1 |
| `getMenuItemCount` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:664` | 0 |
| `getMenuItemValues` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:665` | 0 |
| `getMenuItemTextAtIndex` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:666` | 1 |
| `isTypeaheadInProgress` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:667` | 0 |
| `typeaheadMatchItem` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:668` | 0 |
| `setRippleCenter` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:675` | 0 |
| `activateBottomLine` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:677` | 0 |
| `deactivateBottomLine` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:678` | 0 |
| `notifyChange` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:680` | 2 |
| `hasOutline` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:692` | 0 |
| `notchOutline` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:693` | 0 |
| `closeOutline` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:695` | 0 |
| `hasLabel` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:698` | 0 |
| `floatLabel` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:699` | 0 |
| `getLabelWidth` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:701` | 0 |
| `setLabelRequired` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:702` | 0 |
| `hasClass` | function | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:732` | 0 |
| `addClass` | function | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:738` | 0 |
| `removeClass` | function | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:744` | 0 |
| `addStyle` | function | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:750` | 2 |
| `addMenuClass` | function | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:760` | 0 |
| `removeMenuClass` | function | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:766` | 0 |
| `getSelectAnchorAttr` | function | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:772` | 1 |
| `addSelectAnchorAttr` | function | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:778` | 2 |
| `removeSelectAnchorAttr` | function | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:784` | 1 |
| `getMenuItemValues` | function | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:790` | 0 |
| `getNormalizedXCoordinate` | function | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:794` | 1 |
| `isTouchEvent` | function | no | no | `ICCPlus/src/lib/custom/select/Select.svelte:806` | 0 |
| `getUseDefaultValidation` | function | yes | no | `ICCPlus/src/lib/custom/select/Select.svelte:810` | 1 |
| `setUseDefaultValidation` | function | yes | no | `ICCPlus/src/lib/custom/select/Select.svelte:820` | 1 |
| `focus` | function | yes | no | `ICCPlus/src/lib/custom/select/Select.svelte:824` | 1 |
| `layout` | function | yes | no | `ICCPlus/src/lib/custom/select/Select.svelte:828` | 1 |
| `getElement` | function | yes | no | `ICCPlus/src/lib/custom/select/Select.svelte:832` | 1 |
| `setContent` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/helper-text/HelperText.svelte:94` | 1 |
| `hasClass` | function | no | no | `ICCPlus/src/lib/custom/select/helper-text/HelperText.svelte:114` | 0 |
| `addClass` | function | no | no | `ICCPlus/src/lib/custom/select/helper-text/HelperText.svelte:120` | 0 |
| `removeClass` | function | no | no | `ICCPlus/src/lib/custom/select/helper-text/HelperText.svelte:126` | 0 |
| `getAttr` | function | no | no | `ICCPlus/src/lib/custom/select/helper-text/HelperText.svelte:132` | 1 |
| `addAttr` | function | no | no | `ICCPlus/src/lib/custom/select/helper-text/HelperText.svelte:138` | 2 |
| `removeAttr` | function | no | no | `ICCPlus/src/lib/custom/select/helper-text/HelperText.svelte:144` | 1 |
| `getElement` | function | yes | no | `ICCPlus/src/lib/custom/select/helper-text/HelperText.svelte:150` | 1 |
| `attachTo` | method | no | no | `ICCPlus/src/lib/custom/select/helper-text/mdc/component.ts:37` | 0 |
| `getDefaultFoundation` | method | no | no | `ICCPlus/src/lib/custom/select/helper-text/mdc/component.ts:46` | 2 |
| `addClass` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/helper-text/mdc/component.ts:52` | 0 |
| `removeClass` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/helper-text/mdc/component.ts:55` | 0 |
| `hasClass` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/helper-text/mdc/component.ts:58` | 0 |
| `getAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/helper-text/mdc/component.ts:59` | 0 |
| `setAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/helper-text/mdc/component.ts:60` | 1 |
| `removeAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/helper-text/mdc/component.ts:63` | 0 |
| `setContent` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/helper-text/mdc/component.ts:66` | 0 |
| `addClass` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/helper-text/mdc/foundation.ts:46` | 0 |
| `removeClass` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/helper-text/mdc/foundation.ts:47` | 0 |
| `hasClass` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/helper-text/mdc/foundation.ts:48` | 0 |
| `setAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/helper-text/mdc/foundation.ts:49` | 0 |
| `getAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/helper-text/mdc/foundation.ts:50` | 0 |
| `removeAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/helper-text/mdc/foundation.ts:51` | 0 |
| `setContent` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/helper-text/mdc/foundation.ts:52` | 0 |
| `getId` | method | no | no | `ICCPlus/src/lib/custom/select/helper-text/mdc/foundation.ts:64` | 1 |
| `isVisible` | method | no | no | `ICCPlus/src/lib/custom/select/helper-text/mdc/foundation.ts:71` | 0 |
| `setContent` | method | no | no | `ICCPlus/src/lib/custom/select/helper-text/mdc/foundation.ts:78` | 0 |
| `setValidation` | method | no | no | `ICCPlus/src/lib/custom/select/helper-text/mdc/foundation.ts:90` | 0 |
| `setValidationMsgPersistent` | method | no | no | `ICCPlus/src/lib/custom/select/helper-text/mdc/foundation.ts:103` | 0 |
| `getIsValidation` | method | no | no | `ICCPlus/src/lib/custom/select/helper-text/mdc/foundation.ts:118` | 0 |
| `getIsValidationMsgPersistent` | method | no | no | `ICCPlus/src/lib/custom/select/helper-text/mdc/foundation.ts:126` | 0 |
| `setValidity` | method | no | no | `ICCPlus/src/lib/custom/select/helper-text/mdc/foundation.ts:136` | 1 |
| `showToScreenReader` | method | no | no | `ICCPlus/src/lib/custom/select/helper-text/mdc/foundation.ts:175` | 0 |
| `hide` | method | no | no | `ICCPlus/src/lib/custom/select/helper-text/mdc/foundation.ts:182` | 0 |
| `setContent` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/icon/Icon.svelte:89` | 1 |
| `registerInteractionHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/icon/Icon.svelte:92` | 0 |
| `deregisterInteractionHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/icon/Icon.svelte:94` | 0 |
| `notifyIconAction` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/icon/Icon.svelte:96` | 0 |
| `getAttr` | function | no | no | `ICCPlus/src/lib/custom/select/icon/Icon.svelte:114` | 1 |
| `addAttr` | function | no | no | `ICCPlus/src/lib/custom/select/icon/Icon.svelte:120` | 2 |
| `removeAttr` | function | no | no | `ICCPlus/src/lib/custom/select/icon/Icon.svelte:126` | 1 |
| `getElement` | function | yes | no | `ICCPlus/src/lib/custom/select/icon/Icon.svelte:132` | 1 |
| `attachTo` | method | no | no | `ICCPlus/src/lib/custom/select/icon/mdc/component.ts:37` | 0 |
| `getDefaultFoundation` | method | no | no | `ICCPlus/src/lib/custom/select/icon/mdc/component.ts:46` | 2 |
| `getAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/icon/mdc/component.ts:52` | 0 |
| `setAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/icon/mdc/component.ts:53` | 1 |
| `removeAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/icon/mdc/component.ts:56` | 0 |
| `setContent` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/icon/mdc/component.ts:59` | 0 |
| `registerInteractionHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/icon/mdc/component.ts:62` | 0 |
| `deregisterInteractionHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/icon/mdc/component.ts:65` | 0 |
| `notifyIconAction` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/icon/mdc/component.ts:68` | 0 |
| `getAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/icon/mdc/foundation.ts:47` | 0 |
| `setAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/icon/mdc/foundation.ts:48` | 0 |
| `removeAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/icon/mdc/foundation.ts:49` | 0 |
| `setContent` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/icon/mdc/foundation.ts:50` | 0 |
| `registerInteractionHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/icon/mdc/foundation.ts:51` | 0 |
| `deregisterInteractionHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/icon/mdc/foundation.ts:52` | 0 |
| `notifyIconAction` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/icon/mdc/foundation.ts:53` | 0 |
| `init` | method | no | no | `ICCPlus/src/lib/custom/select/icon/mdc/foundation.ts:71` | 0 |
| `destroy` | method | no | no | `ICCPlus/src/lib/custom/select/icon/mdc/foundation.ts:82` | 0 |
| `setDisabled` | method | no | no | `ICCPlus/src/lib/custom/select/icon/mdc/foundation.ts:91` | 0 |
| `setAriaLabel` | method | no | no | `ICCPlus/src/lib/custom/select/icon/mdc/foundation.ts:105` | 0 |
| `setContent` | method | no | no | `ICCPlus/src/lib/custom/select/icon/mdc/foundation.ts:109` | 0 |
| `handleInteraction` | method | no | no | `ICCPlus/src/lib/custom/select/icon/mdc/foundation.ts:113` | 1 |
| `attachTo` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:61` | 0 |
| `initialize` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:91` | 1 |
| `initialSyncWithDOM` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:162` | 4 |
| `destroy` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:232` | 1 |
| `setValue` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:279` | 2 |
| `setSelectedIndex` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:291` | 0 |
| `layout` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:370` | 0 |
| `layoutOptions` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:378` | 1 |
| `getDefaultFoundation` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:391` | 1 |
| `menuSetup` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:407` | 0 |
| `createRipple` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:419` | 1 |
| `registerInteractionHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:426` | 0 |
| `deregisterInteractionHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:429` | 0 |
| `getSelectAdapterMethods` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:437` | 3 |
| `getMenuItemAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:440` | 0 |
| `setSelectedText` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:442` | 2 |
| `isSelectAnchorFocused` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:455` | 0 |
| `getSelectAnchorAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:456` | 0 |
| `setSelectAnchorAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:458` | 1 |
| `removeSelectAnchorAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:461` | 0 |
| `addMenuClass` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:464` | 0 |
| `removeMenuClass` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:467` | 0 |
| `openMenu` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:470` | 0 |
| `closeMenu` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:473` | 0 |
| `getAnchorElement` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:476` | 0 |
| `setMenuAnchorElement` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:478` | 0 |
| `setMenuAnchorCorner` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:481` | 0 |
| `setMenuWrapFocus` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:484` | 0 |
| `getSelectedIndex` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:487` | 1 |
| `setSelectedIndex` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:491` | 1 |
| `focusMenuItemAtIndex` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:494` | 1 |
| `getMenuItemCount` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:497` | 0 |
| `getMenuItemValues` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:499` | 0 |
| `getMenuItemTextAtIndex` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:500` | 1 |
| `isTypeaheadInProgress` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:502` | 0 |
| `typeaheadMatchItem` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:503` | 0 |
| `getCommonAdapterMethods` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:509` | 2 |
| `addClass` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:512` | 0 |
| `removeClass` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:515` | 0 |
| `hasClass` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:518` | 0 |
| `setRippleCenter` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:519` | 0 |
| `activateBottomLine` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:522` | 0 |
| `deactivateBottomLine` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:525` | 0 |
| `notifyChange` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:528` | 2 |
| `getOutlineAdapterMethods` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:544` | 0 |
| `hasOutline` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:547` | 0 |
| `notchOutline` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:548` | 0 |
| `closeOutline` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:551` | 0 |
| `getLabelAdapterMethods` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:558` | 0 |
| `hasLabel` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:561` | 0 |
| `floatLabel` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:562` | 0 |
| `getLabelWidth` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:565` | 0 |
| `setLabelRequired` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:566` | 0 |
| `getNormalizedXCoordinate` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:577` | 1 |
| `isTouchEvent` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:585` | 0 |
| `getFoundationMap` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/component.ts:592` | 0 |
| `addClass` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:55` | 0 |
| `removeClass` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:56` | 0 |
| `hasClass` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:57` | 0 |
| `activateBottomLine` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:58` | 0 |
| `deactivateBottomLine` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:59` | 0 |
| `getSelectedIndex` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:60` | 0 |
| `setSelectedIndex` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:61` | 0 |
| `hasLabel` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:62` | 0 |
| `floatLabel` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:63` | 0 |
| `getLabelWidth` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:64` | 0 |
| `setLabelRequired` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:65` | 0 |
| `hasOutline` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:66` | 0 |
| `notchOutline` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:67` | 0 |
| `closeOutline` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:68` | 0 |
| `setRippleCenter` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:69` | 0 |
| `notifyChange` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:70` | 0 |
| `setSelectedText` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:71` | 0 |
| `isSelectAnchorFocused` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:72` | 0 |
| `getSelectAnchorAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:73` | 0 |
| `setSelectAnchorAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:74` | 0 |
| `removeSelectAnchorAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:75` | 0 |
| `addMenuClass` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:76` | 0 |
| `removeMenuClass` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:77` | 0 |
| `openMenu` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:78` | 0 |
| `closeMenu` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:79` | 0 |
| `getAnchorElement` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:80` | 0 |
| `setMenuAnchorElement` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:81` | 0 |
| `setMenuAnchorCorner` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:82` | 0 |
| `setMenuWrapFocus` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:83` | 0 |
| `focusMenuItemAtIndex` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:84` | 0 |
| `getMenuItemCount` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:85` | 0 |
| `getMenuItemValues` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:86` | 0 |
| `getMenuItemTextAtIndex` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:87` | 0 |
| `isTypeaheadInProgress` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:88` | 0 |
| `typeaheadMatchItem` | property-arrow | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:89` | 0 |
| `getSelectedIndex` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:135` | 0 |
| `setSelectedIndex` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:139` | 1 |
| `setValue` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:164` | 3 |
| `getValue` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:169` | 1 |
| `getDisabled` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:175` | 0 |
| `setDisabled` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:179` | 0 |
| `openMenu` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:204` | 0 |
| `setHelperTextContent` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:214` | 0 |
| `layout` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:224` | 0 |
| `layoutOptions` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:241` | 0 |
| `handleMenuOpened` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:251` | 0 |
| `handleMenuClosing` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:263` | 0 |
| `handleMenuClosed` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:267` | 1 |
| `handleChange` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:280` | 0 |
| `handleMenuItemAction` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:290` | 1 |
| `handleFocus` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:297` | 0 |
| `handleBlur` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:307` | 1 |
| `handleClick` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:314` | 0 |
| `handleKeydown` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:335` | 0 |
| `notchOutline` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:374` | 0 |
| `setLeadingIconAriaLabel` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:392` | 0 |
| `setLeadingIconContent` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:401` | 0 |
| `getUseDefaultValidation` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:407` | 0 |
| `setUseDefaultValidation` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:411` | 0 |
| `setValid` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:415` | 0 |
| `isValid` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:432` | 3 |
| `setRequired` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:450` | 1 |
| `getRequired` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:460` | 1 |
| `init` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:464` | 0 |
| `blur` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:481` | 1 |
| `syncHelperTextValidity` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:492` | 1 |
| `setClickDebounceTimeout` | method | no | no | `ICCPlus/src/lib/custom/select/mdc/foundation.ts:523` | 0 |
| `getComponents` | function | no | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/ColorPicker.svelte:118` | 0 |
| `getTexts` | function | no | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/ColorPicker.svelte:125` | 0 |
| `mousedown` | function | no | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/ColorPicker.svelte:139` | 1 |
| `keyup` | function | no | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/ColorPicker.svelte:150` | 1 |
| `hasColorChanged` | function | no | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/ColorPicker.svelte:167` | 0 |
| `updateColor` | function | no | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/ColorPicker.svelte:187` | 1 |
| `updateLetter` | function | no | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/ColorPicker.svelte:262` | 1 |
| `updateLetters` | function | no | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/ColorPicker.svelte:276` | 1 |
| `wrapperBoundaryCheck` | function | no | yes | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/ColorPicker.svelte:290` | 3 |
| `clamp` | function | no | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/Picker.svelte:33` | 1 |
| `onClick` | function | no | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/Picker.svelte:37` | 2 |
| `pickerMousedown` | function | no | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/Picker.svelte:52` | 0 |
| `mouseUp` | function | no | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/Picker.svelte:60` | 0 |
| `mouseMove` | function | no | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/Picker.svelte:64` | 0 |
| `touch` | function | no | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/Picker.svelte:68` | 0 |
| `updateColor` | function | no | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/Picker.svelte:81` | 0 |
| `getTexts` | function | no | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/variant/accessibility/A11yNotice.svelte:26` | 0 |
| `isGradeAchieved` | function | yes | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/variant/accessibility/grades.js:11` | 2 |
| `getNumberOfGradeFailed` | function | yes | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/variant/accessibility/grades.js:14` | 2 |
| `preventDefault` | function | no | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/variant/default/Input.svelte:15` | 0 |
| `updateHex` | function | no | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/variant/default/TextInput.svelte:45` | 1 |
| `updateRgb` | function | no | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/variant/default/TextInput.svelte:53` | 1 |
| `updateHsv` | function | no | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/variant/default/TextInput.svelte:66` | 1 |
| `mix` | function | yes | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/utils/colors.js:8` | 1 |
| `average` | function | no | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/utils/colors.js:18` | 0 |
| `getContrast` | function | yes | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/utils/colors.js:23` | 3 |
| `nbGradeSummary` | property-arrow | no | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/utils/texts.js:22` | 2 |
| `trapFocusListener` | function | no | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/utils/trapFocus.js:4` | 0 |
| `isNext` | function | no | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/utils/trapFocus.js:16` | 0 |
| `isPrevious` | function | no | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/utils/trapFocus.js:19` | 0 |
| `trapFocus` | arrow | yes | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/utils/trapFocus.js:32` | 0 |
| `destroy` | method | no | no | `ICCPlus/src/lib/custom/svelte-awesome-color-picker/utils/trapFocus.js:39` | 0 |
| `getElement` | function | yes | no | `ICCPlus/src/lib/custom/textfield/HelperLine.svelte:30` | 1 |
| `toNumber` | function | no | no | `ICCPlus/src/lib/custom/textfield/Input.svelte:122` | 1 |
| `isInputEvent` | function | no | no | `ICCPlus/src/lib/custom/textfield/Input.svelte:129` | 1 |
| `valueUpdater` | function | no | no | `ICCPlus/src/lib/custom/textfield/Input.svelte:136` | 3 |
| `changeHandler` | function | no | no | `ICCPlus/src/lib/custom/textfield/Input.svelte:200` | 2 |
| `getAttr` | function | yes | no | `ICCPlus/src/lib/custom/textfield/Input.svelte:215` | 2 |
| `addAttr` | function | yes | no | `ICCPlus/src/lib/custom/textfield/Input.svelte:221` | 3 |
| `removeAttr` | function | yes | no | `ICCPlus/src/lib/custom/textfield/Input.svelte:227` | 2 |
| `focus` | function | yes | no | `ICCPlus/src/lib/custom/textfield/Input.svelte:233` | 1 |
| `blur` | function | yes | no | `ICCPlus/src/lib/custom/textfield/Input.svelte:237` | 2 |
| `getElement` | function | yes | no | `ICCPlus/src/lib/custom/textfield/Input.svelte:241` | 1 |
| `getElement` | function | yes | no | `ICCPlus/src/lib/custom/textfield/Prefix.svelte:30` | 1 |
| `getElement` | function | yes | no | `ICCPlus/src/lib/custom/textfield/Suffix.svelte:30` | 1 |
| `changeHandler` | function | no | no | `ICCPlus/src/lib/custom/textfield/Textarea.svelte:86` | 0 |
| `getAttr` | function | yes | no | `ICCPlus/src/lib/custom/textfield/Textarea.svelte:93` | 2 |
| `addAttr` | function | yes | no | `ICCPlus/src/lib/custom/textfield/Textarea.svelte:99` | 3 |
| `removeAttr` | function | yes | no | `ICCPlus/src/lib/custom/textfield/Textarea.svelte:105` | 2 |
| `focus` | function | yes | no | `ICCPlus/src/lib/custom/textfield/Textarea.svelte:111` | 1 |
| `blur` | function | yes | no | `ICCPlus/src/lib/custom/textfield/Textarea.svelte:115` | 2 |
| `getElement` | function | yes | no | `ICCPlus/src/lib/custom/textfield/Textarea.svelte:119` | 1 |
| `uninitializedValue` | arrow | no | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:284` | 0 |
| `isUninitializedValue` | function | no | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:285` | 1 |
| `registerTextFieldInteractionHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:645` | 0 |
| `deregisterTextFieldInteractionHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:647` | 0 |
| `registerValidationAttributeChangeHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:649` | 1 |
| `getAttributesList` | arrow | no | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:650` | 1 |
| `deregisterValidationAttributeChangeHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:666` | 0 |
| `getNativeInput` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:671` | 0 |
| `setInputAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:672` | 2 |
| `removeInputAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:675` | 1 |
| `isFocused` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:678` | 0 |
| `registerInputInteractionHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:679` | 0 |
| `deregisterInputInteractionHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:691` | 0 |
| `floatLabel` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:699` | 0 |
| `getLabelWidth` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:701` | 0 |
| `hasLabel` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:702` | 0 |
| `shakeLabel` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:703` | 0 |
| `setLabelRequired` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:705` | 0 |
| `activateLineRipple` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:709` | 0 |
| `deactivateLineRipple` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:711` | 0 |
| `setLineRippleTransformOrigin` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:713` | 0 |
| `closeOutline` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:717` | 0 |
| `hasOutline` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:718` | 0 |
| `notchOutline` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:719` | 0 |
| `hasClass` | function | no | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:771` | 0 |
| `addClass` | function | no | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:777` | 0 |
| `removeClass` | function | no | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:783` | 0 |
| `addStyle` | function | no | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:789` | 2 |
| `focus` | function | yes | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:799` | 1 |
| `blur` | function | yes | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:803` | 2 |
| `layout` | function | yes | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:807` | 1 |
| `getElement` | function | yes | no | `ICCPlus/src/lib/custom/textfield/Textfield.svelte:814` | 1 |
| `setContent` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/character-counter/CharacterCounter.svelte:56` | 1 |
| `setCounterValue` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/character-counter/CharacterCounter.svelte:59` | 0 |
| `getElement` | function | yes | no | `ICCPlus/src/lib/custom/textfield/character-counter/CharacterCounter.svelte:77` | 1 |
| `attachTo` | method | no | no | `ICCPlus/src/lib/custom/textfield/character-counter/mdc/component.ts:37` | 0 |
| `getDefaultFoundation` | method | no | no | `ICCPlus/src/lib/custom/textfield/character-counter/mdc/component.ts:46` | 1 |
| `setContent` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/character-counter/mdc/component.ts:51` | 0 |
| `setCounterValue` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/character-counter/mdc/component.ts:54` | 0 |
| `setContent` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/character-counter/mdc/foundation.ts:45` | 0 |
| `setCounterValue` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/character-counter/mdc/foundation.ts:46` | 0 |
| `setCounterValue` | method | no | no | `ICCPlus/src/lib/custom/textfield/character-counter/mdc/foundation.ts:57` | 0 |
| `setContent` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/HelperText.svelte:94` | 1 |
| `hasClass` | function | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/HelperText.svelte:114` | 0 |
| `addClass` | function | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/HelperText.svelte:120` | 0 |
| `removeClass` | function | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/HelperText.svelte:126` | 0 |
| `getAttr` | function | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/HelperText.svelte:132` | 1 |
| `addAttr` | function | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/HelperText.svelte:138` | 2 |
| `removeAttr` | function | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/HelperText.svelte:144` | 1 |
| `getElement` | function | yes | no | `ICCPlus/src/lib/custom/textfield/helper-text/HelperText.svelte:150` | 1 |
| `attachTo` | method | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/mdc/component.ts:37` | 0 |
| `getDefaultFoundation` | method | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/mdc/component.ts:46` | 2 |
| `addClass` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/mdc/component.ts:52` | 0 |
| `removeClass` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/mdc/component.ts:55` | 0 |
| `hasClass` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/mdc/component.ts:58` | 0 |
| `getAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/mdc/component.ts:59` | 0 |
| `setAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/mdc/component.ts:60` | 1 |
| `removeAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/mdc/component.ts:63` | 0 |
| `setContent` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/mdc/component.ts:66` | 0 |
| `addClass` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/mdc/foundation.ts:46` | 0 |
| `removeClass` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/mdc/foundation.ts:47` | 0 |
| `hasClass` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/mdc/foundation.ts:48` | 0 |
| `getAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/mdc/foundation.ts:49` | 0 |
| `setAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/mdc/foundation.ts:50` | 0 |
| `removeAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/mdc/foundation.ts:51` | 0 |
| `setContent` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/mdc/foundation.ts:52` | 0 |
| `getId` | method | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/mdc/foundation.ts:61` | 1 |
| `isVisible` | method | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/mdc/foundation.ts:65` | 0 |
| `setContent` | method | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/mdc/foundation.ts:72` | 0 |
| `isPersistent` | method | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/mdc/foundation.ts:76` | 0 |
| `setPersistent` | method | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/mdc/foundation.ts:83` | 0 |
| `isValidation` | method | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/mdc/foundation.ts:94` | 0 |
| `setValidation` | method | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/mdc/foundation.ts:102` | 0 |
| `showToScreenReader` | method | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/mdc/foundation.ts:113` | 0 |
| `setValidity` | method | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/mdc/foundation.ts:120` | 0 |
| `hide` | method | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/mdc/foundation.ts:151` | 0 |
| `refreshAlertRole` | method | no | no | `ICCPlus/src/lib/custom/textfield/helper-text/mdc/foundation.ts:155` | 0 |
| `setContent` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/icon/Icon.svelte:101` | 1 |
| `registerInteractionHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/icon/Icon.svelte:104` | 0 |
| `deregisterInteractionHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/icon/Icon.svelte:106` | 0 |
| `notifyIconAction` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/icon/Icon.svelte:108` | 0 |
| `getAttr` | function | no | no | `ICCPlus/src/lib/custom/textfield/icon/Icon.svelte:137` | 1 |
| `addAttr` | function | no | no | `ICCPlus/src/lib/custom/textfield/icon/Icon.svelte:143` | 2 |
| `removeAttr` | function | no | no | `ICCPlus/src/lib/custom/textfield/icon/Icon.svelte:149` | 1 |
| `getElement` | function | yes | no | `ICCPlus/src/lib/custom/textfield/icon/Icon.svelte:155` | 1 |
| `attachTo` | method | no | no | `ICCPlus/src/lib/custom/textfield/icon/mdc/component.ts:37` | 0 |
| `getDefaultFoundation` | method | no | no | `ICCPlus/src/lib/custom/textfield/icon/mdc/component.ts:46` | 2 |
| `getAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/icon/mdc/component.ts:52` | 0 |
| `setAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/icon/mdc/component.ts:53` | 1 |
| `removeAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/icon/mdc/component.ts:56` | 0 |
| `setContent` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/icon/mdc/component.ts:59` | 0 |
| `registerInteractionHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/icon/mdc/component.ts:62` | 0 |
| `deregisterInteractionHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/icon/mdc/component.ts:65` | 0 |
| `notifyIconAction` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/icon/mdc/component.ts:68` | 0 |
| `getAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/icon/mdc/foundation.ts:51` | 0 |
| `setAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/icon/mdc/foundation.ts:52` | 0 |
| `removeAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/icon/mdc/foundation.ts:53` | 0 |
| `setContent` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/icon/mdc/foundation.ts:54` | 0 |
| `registerInteractionHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/icon/mdc/foundation.ts:55` | 0 |
| `deregisterInteractionHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/icon/mdc/foundation.ts:56` | 0 |
| `notifyIconAction` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/icon/mdc/foundation.ts:57` | 0 |
| `init` | method | no | no | `ICCPlus/src/lib/custom/textfield/icon/mdc/foundation.ts:73` | 0 |
| `destroy` | method | no | no | `ICCPlus/src/lib/custom/textfield/icon/mdc/foundation.ts:84` | 0 |
| `setDisabled` | method | no | no | `ICCPlus/src/lib/custom/textfield/icon/mdc/foundation.ts:93` | 0 |
| `setAriaLabel` | method | no | no | `ICCPlus/src/lib/custom/textfield/icon/mdc/foundation.ts:107` | 0 |
| `setContent` | method | no | no | `ICCPlus/src/lib/custom/textfield/icon/mdc/foundation.ts:111` | 0 |
| `handleInteraction` | method | no | no | `ICCPlus/src/lib/custom/textfield/icon/mdc/foundation.ts:115` | 1 |
| `attachTo` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:72` | 0 |
| `initialize` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:92` | 1 |
| `destroy` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:176` | 0 |
| `initialSyncWithDOM` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:208` | 0 |
| `focus` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:407` | 0 |
| `layout` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:414` | 0 |
| `getDefaultFoundation` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:419` | 1 |
| `getRootAdapterMethods` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:435` | 1 |
| `addClass` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:438` | 0 |
| `removeClass` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:441` | 0 |
| `hasClass` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:444` | 0 |
| `registerTextFieldInteractionHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:445` | 0 |
| `deregisterTextFieldInteractionHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:448` | 0 |
| `registerValidationAttributeChangeHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:451` | 1 |
| `getAttributesList` | arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:452` | 1 |
| `deregisterValidationAttributeChangeHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:466` | 0 |
| `getInputAdapterMethods` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:473` | 1 |
| `getNativeInput` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:476` | 0 |
| `setInputAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:477` | 1 |
| `removeInputAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:480` | 0 |
| `isFocused` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:483` | 0 |
| `registerInputInteractionHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:484` | 0 |
| `deregisterInputInteractionHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:487` | 0 |
| `getLabelAdapterMethods` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:494` | 0 |
| `floatLabel` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:496` | 0 |
| `getLabelWidth` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:499` | 0 |
| `hasLabel` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:500` | 0 |
| `shakeLabel` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:501` | 0 |
| `setLabelRequired` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:504` | 0 |
| `getLineRippleAdapterMethods` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:510` | 0 |
| `activateLineRipple` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:512` | 0 |
| `deactivateLineRipple` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:517` | 0 |
| `setLineRippleTransformOrigin` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:522` | 0 |
| `getOutlineAdapterMethods` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:530` | 0 |
| `closeOutline` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:532` | 0 |
| `hasOutline` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:535` | 0 |
| `notchOutline` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:536` | 0 |
| `getFoundationMap` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:545` | 0 |
| `createRipple` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:562` | 1 |
| `isSurfaceActive` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:576` | 0 |
| `registerInteractionHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:577` | 0 |
| `deregisterInteractionHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/component.ts:580` | 0 |
| `addClass` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:88` | 0 |
| `removeClass` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:89` | 0 |
| `hasClass` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:90` | 0 |
| `setInputAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:91` | 0 |
| `removeInputAttr` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:92` | 0 |
| `registerTextFieldInteractionHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:93` | 0 |
| `deregisterTextFieldInteractionHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:94` | 0 |
| `registerInputInteractionHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:95` | 0 |
| `deregisterInputInteractionHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:96` | 0 |
| `registerValidationAttributeChangeHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:97` | 0 |
| `deregisterValidationAttributeChangeHandler` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:99` | 0 |
| `getNativeInput` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:100` | 0 |
| `isFocused` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:101` | 0 |
| `activateLineRipple` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:102` | 0 |
| `deactivateLineRipple` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:103` | 0 |
| `setLineRippleTransformOrigin` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:104` | 0 |
| `shakeLabel` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:105` | 0 |
| `floatLabel` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:106` | 0 |
| `setLabelRequired` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:107` | 0 |
| `hasLabel` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:108` | 0 |
| `getLabelWidth` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:109` | 0 |
| `hasOutline` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:110` | 0 |
| `notchOutline` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:111` | 0 |
| `closeOutline` | property-arrow | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:112` | 0 |
| `init` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:176` | 2 |
| `destroy` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:217` | 1 |
| `handleTextFieldInteraction` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:250` | 0 |
| `handleValidationAttributeChange` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:261` | 1 |
| `notchOutline` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:279` | 0 |
| `activateFocus` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:295` | 0 |
| `setTransformOrigin` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:319` | 1 |
| `handleInput` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:337` | 0 |
| `autoCompleteFocus` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:346` | 0 |
| `deactivateFocus` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:355` | 0 |
| `getValue` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:372` | 1 |
| `setValue` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:379` | 2 |
| `isValid` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:404` | 0 |
| `setValid` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:411` | 0 |
| `setValidateOnValueChange` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:425` | 0 |
| `getValidateOnValueChange` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:433` | 0 |
| `setUseNativeValidation` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:443` | 0 |
| `isDisabled` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:447` | 0 |
| `setDisabled` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:454` | 0 |
| `setHelperTextContent` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:462` | 0 |
| `setLeadingIconAriaLabel` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:471` | 0 |
| `setLeadingIconContent` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:480` | 0 |
| `setTrailingIconAriaLabel` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:489` | 0 |
| `setTrailingIconContent` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:498` | 0 |
| `setcharacterCounter` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:508` | 1 |
| `isBadInput` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:527` | 0 |
| `isNativeInputValid` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:535` | 0 |
| `styleValidity` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:542` | 1 |
| `styleFocused` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:573` | 0 |
| `styleDisabled` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:585` | 0 |
| `styleFloating` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:606` | 0 |
| `getNativeInput` | method | no | no | `ICCPlus/src/lib/custom/textfield/mdc/foundation.ts:619` | 3 |
| `tooltip` | function | yes | no | `ICCPlus/src/lib/custom/tooltip/store.svelte.ts:18` | 6 |
| `show` | function | no | no | `ICCPlus/src/lib/custom/tooltip/store.svelte.ts:21` | 5 |
| `hide` | function | no | no | `ICCPlus/src/lib/custom/tooltip/store.svelte.ts:41` | 0 |
| `destroy` | method | no | no | `ICCPlus/src/lib/custom/tooltip/store.svelte.ts:55` | 1 |
| `getSelectedObjectName` | function | no | no | `ICCPlus/src/lib/shared/AppBuildForm.svelte:69` | 13 |
| `compressString` | function | no | yes | `ICCPlus/src/lib/shared/AppBuildForm.svelte:145` | 0 |
| `decompressString` | function | no | yes | `ICCPlus/src/lib/shared/AppBuildForm.svelte:158` | 0 |
| `loadBuild` | function | no | yes | `ICCPlus/src/lib/shared/AppBuildForm.svelte:167` | 0 |
| `renderIcon` | function | no | no | `ICCPlus/src/lib/shared/AppPointBar.svelte:72` | 8 |
| `addonWidthClass` | function | no | no | `ICCPlus/src/lib/shared/ViewAddon.svelte:621` | 4 |
| `copyTooltip` | function | no | no | `ICCPlus/src/lib/shared/ViewAddon.svelte:642` | 4 |
| `getRadius` | function | no | no | `ICCPlus/src/lib/shared/ViewAddon.svelte:654` | 5 |
| `handleCounter` | function | no | yes | `ICCPlus/src/lib/shared/ViewAddon.svelte:694` | 12 |
| `activateObject` | function | no | no | `ICCPlus/src/lib/shared/ViewAddon.svelte:717` | 17 |
| `clickCounterPlus` | function | no | no | `ICCPlus/src/lib/shared/ViewMultiChoice.svelte:95` | 0 |
| `clickCounterMinus` | function | no | no | `ICCPlus/src/lib/shared/ViewMultiChoice.svelte:99` | 0 |
| `handleSliderUp` | function | no | yes | `ICCPlus/src/lib/shared/ViewMultiChoice.svelte:103` | 1 |
| `blur` | arrow | no | no | `ICCPlus/src/lib/shared/ViewMultiChoice.svelte:104` | 1 |
| `clickNumber` | function | no | no | `ICCPlus/src/lib/shared/ViewMultiChoice.svelte:130` | 4 |
| `handleManually` | function | no | yes | `ICCPlus/src/lib/shared/ViewMultiChoice.svelte:138` | 2 |
| `setFilters` | function | no | no | `ICCPlus/src/lib/shared/ViewObject.svelte:538` | 82 |
| `objectWidthClass` | function | no | no | `ICCPlus/src/lib/shared/ViewObject.svelte:651` | 8 |
| `handleCounter` | function | no | yes | `ICCPlus/src/lib/shared/ViewObject.svelte:674` | 11 |
| `activateObject` | function | no | no | `ICCPlus/src/lib/shared/ViewObject.svelte:698` | 17 |
| `copyTooltip` | function | no | no | `ICCPlus/src/lib/shared/ViewObject.svelte:735` | 5 |
| `deselectAll` | function | no | yes | `ICCPlus/src/lib/shared/ViewRow.svelte:207` | 7 |
| `buttonActivate` | function | no | no | `ICCPlus/src/lib/shared/ViewRow.svelte:236` | 38 |
| `copyTooltip` | function | no | no | `ICCPlus/src/lib/shared/ViewRow.svelte:383` | 5 |
| `isPointtypeActivated` | function | no | no | `ICCPlus/src/lib/shared/ViewScore.svelte:274` | 7 |
| `setValue` | function | no | no | `ICCPlus/src/lib/store/CustomAutocomplete.svelte:51` | 2 |
| `ready` | method | no | no | `ICCPlus/src/lib/store/ImageUpload.svelte:196` | 2 |
| `setCropPosition` | function | no | no | `ICCPlus/src/lib/store/ImageUpload.svelte:232` | 1 |
| `beforeClose` | function | no | no | `ICCPlus/src/lib/store/ImageUpload.svelte:281` | 0 |
| `redraw` | function | no | no | `ICCPlus/src/lib/store/ImageUpload.svelte:286` | 1 |
| `compressImage` | function | no | no | `ICCPlus/src/lib/store/ImageUpload.svelte:293` | 1 |
| `changeAspect` | function | no | no | `ICCPlus/src/lib/store/ImageUpload.svelte:299` | 2 |
| `cropImage` | function | no | no | `ICCPlus/src/lib/store/ImageUpload.svelte:306` | 2 |
| `drawImage` | function | no | no | `ICCPlus/src/lib/store/ImageUpload.svelte:314` | 0 |
| `processNextImage` | function | no | no | `ICCPlus/src/lib/store/ImageUpload.svelte:321` | 2 |
| `setImage` | function | no | no | `ICCPlus/src/lib/store/ImageUpload.svelte:352` | 1 |
| `getImage` | function | no | no | `ICCPlus/src/lib/store/ImageUpload.svelte:363` | 0 |
| `initAspect` | function | no | no | `ICCPlus/src/lib/store/ImageUpload.svelte:370` | 5 |
| `setAspectWidth` | function | no | no | `ICCPlus/src/lib/store/ImageUpload.svelte:400` | 4 |
| `setAspectHeight` | function | no | no | `ICCPlus/src/lib/store/ImageUpload.svelte:427` | 4 |
| `updateStrings` | function | no | no | `ICCPlus/src/lib/store/PictureInput.svelte:244` | 0 |
| `onClick` | function | no | no | `ICCPlus/src/lib/store/PictureInput.svelte:254` | 0 |
| `onResize` | function | no | no | `ICCPlus/src/lib/store/PictureInput.svelte:261` | 0 |
| `onDragEnter` | function | no | no | `ICCPlus/src/lib/store/PictureInput.svelte:267` | 0 |
| `onDragLeave` | function | no | no | `ICCPlus/src/lib/store/PictureInput.svelte:272` | 0 |
| `onFileDrop` | function | no | no | `ICCPlus/src/lib/store/PictureInput.svelte:277` | 0 |
| `onFileChange` | function | no | no | `ICCPlus/src/lib/store/PictureInput.svelte:282` | 3 |
| `loadImage` | function | no | no | `ICCPlus/src/lib/store/PictureInput.svelte:340` | 2 |
| `drawImage` | function | no | no | `ICCPlus/src/lib/store/PictureInput.svelte:364` | 3 |
| `selectImage` | function | no | no | `ICCPlus/src/lib/store/PictureInput.svelte:408` | 0 |
| `removeImage` | function | no | no | `ICCPlus/src/lib/store/PictureInput.svelte:412` | 5 |
| `rotateImage` | function | no | no | `ICCPlus/src/lib/store/PictureInput.svelte:432` | 0 |
| `resizeCanvas` | function | no | no | `ICCPlus/src/lib/store/PictureInput.svelte:441` | 1 |
| `getOrientation` | function | no | no | `ICCPlus/src/lib/store/PictureInput.svelte:454` | 0 |
| `switchCanvasOrientation` | function | no | no | `ICCPlus/src/lib/store/PictureInput.svelte:460` | 0 |
| `rotateCanvas` | function | no | no | `ICCPlus/src/lib/store/PictureInput.svelte:466` | 0 |
| `setOrientation` | function | no | no | `ICCPlus/src/lib/store/PictureInput.svelte:471` | 0 |
| `getEXIFOrientation` | function | no | no | `ICCPlus/src/lib/store/PictureInput.svelte:482` | 0 |
| `preloadImage` | function | no | no | `ICCPlus/src/lib/store/PictureInput.svelte:514` | 4 |
| `getAllAttributes` | function | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:31` | 2 |
| `createAllAttributesAttr` | function | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:42` | 2 |
| `parseHTML` | property-arrow | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:45` | 2 |
| `renderHTML` | property-arrow | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:52` | 0 |
| `createGenericNode` | function | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:58` | 3 |
| `parseHTML` | method | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:72` | 0 |
| `getAttrs` | property-arrow | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:75` | 0 |
| `renderHTML` | method | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:79` | 0 |
| `addAttributes` | method | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:85` | 0 |
| `createGenericMark` | function | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:93` | 1 |
| `parseHTML` | method | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:100` | 0 |
| `getAttrs` | property-arrow | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:103` | 0 |
| `renderHTML` | method | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:107` | 0 |
| `addAttributes` | method | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:111` | 0 |
| `parseHTML` | method | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:129` | 0 |
| `getAttrs` | property-arrow | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:133` | 0 |
| `renderHTML` | method | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:138` | 0 |
| `addAttributes` | method | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:142` | 0 |
| `addCommands` | method | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:148` | 2 |
| `customToggleTextAlign` | property-arrow | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:151` | 1 |
| `createCustomExtension` | function | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:183` | 0 |
| `addAttributes` | method | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:185` | 0 |
| `addAttributes` | method | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:194` | 1 |
| `parseHTML` | property-arrow | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:199` | 0 |
| `renderHTML` | property-arrow | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:200` | 1 |
| `addAttributes` | method | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:207` | 1 |
| `parseHTML` | property-arrow | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:212` | 0 |
| `renderHTML` | property-arrow | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:213` | 0 |
| `parseHTML` | property-arrow | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:217` | 1 |
| `renderHTML` | property-arrow | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:218` | 1 |
| `parseHTML` | property-arrow | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:221` | 0 |
| `renderHTML` | property-arrow | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:222` | 0 |
| `parseHTML` | property-arrow | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:225` | 0 |
| `renderHTML` | property-arrow | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:226` | 0 |
| `addCommands` | method | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:231` | 3 |
| `clearColor` | property-arrow | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:234` | 1 |
| `clearBackgroundColor` | property-arrow | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:250` | 2 |
| `clearFontSize` | property-arrow | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:266` | 1 |
| `clearLineHeight` | property-arrow | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:282` | 1 |
| `parseHTML` | method | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:301` | 0 |
| `getAttrs` | property-arrow | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:305` | 0 |
| `parseHTML` | method | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:328` | 0 |
| `getAttrs` | property-arrow | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:331` | 0 |
| `renderHTML` | method | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:335` | 0 |
| `addAttributes` | method | no | no | `ICCPlus/src/lib/store/SanitizeExtensions.ts:339` | 0 |
| `isEmpty` | function | no | no | `ICCPlus/src/lib/store/Tiptap.svelte:317` | 1 |
| `onTransaction` | property-arrow | no | no | `ICCPlus/src/lib/store/Tiptap.svelte:382` | 5 |
| `removeNewlinesInsideList` | function | no | no | `ICCPlus/src/lib/store/Tiptap.svelte:453` | 2 |
| `convertNewlinesToBr` | function | no | no | `ICCPlus/src/lib/store/Tiptap.svelte:501` | 1 |
| `convertBrToNewlines` | function | no | no | `ICCPlus/src/lib/store/Tiptap.svelte:521` | 0 |
| `clickOutside` | function | no | no | `ICCPlus/src/lib/store/Tiptap.svelte:532` | 0 |
| `handleClick` | arrow | no | no | `ICCPlus/src/lib/store/Tiptap.svelte:534` | 0 |
| `destroy` | method | no | no | `ICCPlus/src/lib/store/Tiptap.svelte:544` | 0 |
| `toggleBold` | function | no | no | `ICCPlus/src/lib/store/Tiptap.svelte:550` | 0 |
| `toggleItalic` | function | no | no | `ICCPlus/src/lib/store/Tiptap.svelte:556` | 0 |
| `toggleUnderline` | function | no | no | `ICCPlus/src/lib/store/Tiptap.svelte:562` | 0 |
| `toggleStrike` | function | no | no | `ICCPlus/src/lib/store/Tiptap.svelte:568` | 0 |
| `applyTextColor` | function | no | no | `ICCPlus/src/lib/store/Tiptap.svelte:574` | 0 |
| `unsetTextColor` | function | no | no | `ICCPlus/src/lib/store/Tiptap.svelte:581` | 0 |
| `applyBackgroundColor` | function | no | no | `ICCPlus/src/lib/store/Tiptap.svelte:588` | 1 |
| `unsetBackgroundColor` | function | no | no | `ICCPlus/src/lib/store/Tiptap.svelte:595` | 0 |
| `toggleFontSize` | function | no | no | `ICCPlus/src/lib/store/Tiptap.svelte:602` | 0 |
| `setFontSize` | function | no | no | `ICCPlus/src/lib/store/Tiptap.svelte:606` | 0 |
| `toggleTextColor` | function | no | no | `ICCPlus/src/lib/store/Tiptap.svelte:617` | 0 |
| `toggleBackgroundColor` | function | no | no | `ICCPlus/src/lib/store/Tiptap.svelte:624` | 1 |
| `toggleRawHTML` | function | no | no | `ICCPlus/src/lib/store/Tiptap.svelte:631` | 1 |
| `toggleLineHeight` | function | no | no | `ICCPlus/src/lib/store/Tiptap.svelte:653` | 0 |
| `setLineHeight` | function | no | no | `ICCPlus/src/lib/store/Tiptap.svelte:657` | 0 |
| `toggleLink` | function | no | no | `ICCPlus/src/lib/store/Tiptap.svelte:668` | 0 |
| `applyLink` | function | no | no | `ICCPlus/src/lib/store/Tiptap.svelte:680` | 0 |
| `toggleAlignBox` | function | no | no | `ICCPlus/src/lib/store/Tiptap.svelte:692` | 0 |
| `toggleAlign` | function | no | no | `ICCPlus/src/lib/store/Tiptap.svelte:696` | 0 |
| `copy` | property-arrow | no | no | `ICCPlus/src/lib/store/editor.svelte.ts:18` | 1 |
| `paste` | property-arrow | no | no | `ICCPlus/src/lib/store/editor.svelte.ts:19` | 1 |
| `clear` | property-arrow | no | no | `ICCPlus/src/lib/store/editor.svelte.ts:20` | 1 |
| `export` | property-arrow | no | no | `ICCPlus/src/lib/store/editor.svelte.ts:21` | 1 |
| `getRows` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:52` | 1 |
| `getChoices` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:55` | 1 |
| `getBackpackRows` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:58` | 1 |
| `getBackpackChoices` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:61` | 1 |
| `getGroups` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:64` | 1 |
| `getPointTypes` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:67` | 1 |
| `getVariables` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:70` | 1 |
| `getWords` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:73` | 1 |
| `getGlobalRequirement` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:76` | 1 |
| `getDesignGroups` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:79` | 1 |
| `getSelectables` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:82` | 1 |
| `getBackpackSelectables` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:85` | 1 |
| `getChoicesAndVariables` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:88` | 1 |
| `getSoundEffects` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:91` | 1 |
| `autoSave` | function | yes | yes | `ICCPlus/src/lib/store/editor.svelte.ts:95` | 12 |
| `getOldAutoSave` | function | no | yes | `ICCPlus/src/lib/store/editor.svelte.ts:147` | 0 |
| `setOldSave` | function | no | yes | `ICCPlus/src/lib/store/editor.svelte.ts:196` | 2 |
| `initStoreSaves` | function | yes | yes | `ICCPlus/src/lib/store/editor.svelte.ts:214` | 8 |
| `getPointTypeLabel` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:266` | 3 |
| `getGroupLabel` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:273` | 4 |
| `getRowLabel` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:280` | 5 |
| `getGlobalReqLabel` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:290` | 4 |
| `getDesignLabel` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:297` | 4 |
| `getSfxLabel` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:304` | 3 |
| `getWordLabel` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:311` | 3 |
| `getChoiceAndVariableLabel` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:318` | 6 |
| `loadFromDisk` | function | yes | yes | `ICCPlus/src/lib/store/editor.svelte.ts:335` | 6 |
| `exportData` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:427` | 8 |
| `importRequirement` | function | no | no | `ICCPlus/src/lib/store/editor.svelte.ts:451` | 3 |
| `importChoice` | function | no | no | `ICCPlus/src/lib/store/editor.svelte.ts:477` | 7 |
| `importData` | function | yes | yes | `ICCPlus/src/lib/store/editor.svelte.ts:562` | 38 |
| `getMimeFromBlob` | function | no | no | `ICCPlus/src/lib/store/editor.svelte.ts:1029` | 1 |
| `replaceFields` | function | no | no | `ICCPlus/src/lib/store/editor.svelte.ts:1039` | 0 |
| `replaceImages` | function | no | no | `ICCPlus/src/lib/store/editor.svelte.ts:1052` | 22 |
| `setShortcut` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:1132` | 2 |
| `getDate` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:1151` | 2 |
| `scrollToLastRow` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:1163` | 2 |
| `tryScroll` | function | no | no | `ICCPlus/src/lib/store/editor.svelte.ts:1168` | 1 |
| `rgbToHex` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:1183` | 1 |
| `toggleAltMenu` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:1195` | 2 |
| `removeAnchor` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:1200` | 6 |
| `pasteObject` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:1211` | 29 |
| `clearClipboard` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:1342` | 12 |
| `copyObject` | function | no | no | `ICCPlus/src/lib/store/editor.svelte.ts:1376` | 9 |
| `copyScores` | function | no | no | `ICCPlus/src/lib/store/editor.svelte.ts:1395` | 7 |
| `pasteScore` | function | no | no | `ICCPlus/src/lib/store/editor.svelte.ts:1412` | 7 |
| `copyAddons` | function | no | no | `ICCPlus/src/lib/store/editor.svelte.ts:1427` | 6 |
| `pasteAddon` | function | no | no | `ICCPlus/src/lib/store/editor.svelte.ts:1443` | 20 |
| `copyRequireds` | function | no | no | `ICCPlus/src/lib/store/editor.svelte.ts:1486` | 8 |
| `pasteRequired` | function | no | no | `ICCPlus/src/lib/store/editor.svelte.ts:1502` | 6 |
| `copyGroups` | function | no | no | `ICCPlus/src/lib/store/editor.svelte.ts:1515` | 7 |
| `pasteGroup` | function | no | no | `ICCPlus/src/lib/store/editor.svelte.ts:1530` | 9 |
| `copyDesignGroups` | function | no | no | `ICCPlus/src/lib/store/editor.svelte.ts:1548` | 6 |
| `pasteDesignGroup` | function | no | no | `ICCPlus/src/lib/store/editor.svelte.ts:1563` | 7 |
| `choiceContext` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:1581` | 12 |
| `requiredContext` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:1602` | 12 |
| `scoreContext` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:1623` | 12 |
| `addonContext` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:1644` | 11 |
| `groupContext` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:1665` | 8 |
| `dGroupContext` | function | yes | no | `ICCPlus/src/lib/store/editor.svelte.ts:1682` | 7 |
| `update` | arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:804` | 0 |
| `getSearchables` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:827` | 1 |
| `createCyoaPlusDB` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:835` | 0 |
| `getOldDB` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:860` | 0 |
| `getDB` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:869` | 8 |
| `delay` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:1116` | 1 |
| `cleanup` | arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:1125` | 0 |
| `onAbort` | arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:1130` | 0 |
| `buildAutoSave` | function | yes | yes | `ICCPlus/src/lib/store/store.svelte.ts:1144` | 11 |
| `saveToSlot` | function | yes | yes | `ICCPlus/src/lib/store/store.svelte.ts:1193` | 5 |
| `deleteSlot` | function | yes | yes | `ICCPlus/src/lib/store/store.svelte.ts:1217` | 5 |
| `loadFromSlot` | function | yes | yes | `ICCPlus/src/lib/store/store.svelte.ts:1241` | 1 |
| `initBuildSaves` | function | yes | yes | `ICCPlus/src/lib/store/store.svelte.ts:1252` | 7 |
| `getSelectedObjectId` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:1296` | 22 |
| `getTimestamp` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:1376` | 1 |
| `getChoiceLabel` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:1388` | 5 |
| `getReqText` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:1401` | 18 |
| `getChoiceTitle` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:1492` | 5 |
| `checkInitId` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:1500` | 1 |
| `generateId` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:1504` | 5 |
| `objectWidthToNum` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:1521` | 1 |
| `widthToNum` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:1539` | 1 |
| `fixedWidth` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:1563` | 1 |
| `checkWordChange` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:1583` | 4 |
| `getCombinedRegex` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:1592` | 3 |
| `replaceText` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:1600` | 14 |
| `getStyling` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:1628` | 16 |
| `checkDupId` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:1720` | 2 |
| `checkPointEnable` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:1728` | 8 |
| `checkActivated` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:1746` | 2 |
| `getPriority` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:1756` | 2 |
| `evaluateNode` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:1769` | 3 |
| `getMoreValue` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:1786` | 21 |
| `checkReq` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:1841` | 38 |
| `checkRequirements` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:2041` | 2 |
| `wrapYoutubePlayer` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:2061` | 4 |
| `load` | method | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2064` | 1 |
| `play` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2073` | 0 |
| `pause` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2074` | 0 |
| `stop` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2075` | 0 |
| `mute` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2076` | 0 |
| `unMute` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2077` | 0 |
| `setVolume` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2079` | 0 |
| `isPlaying` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2081` | 0 |
| `isStopped` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2082` | 0 |
| `isMuted` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2083` | 0 |
| `seekTo` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2085` | 0 |
| `getCurrentTime` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2090` | 0 |
| `getDuration` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2091` | 0 |
| `getPlayerState` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2092` | 0 |
| `getTitle` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2094` | 1 |
| `getId` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2096` | 0 |
| `wrapAudioPlayer` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:2100` | 6 |
| `load` | method | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2121` | 2 |
| `play` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2129` | 1 |
| `pause` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2134` | 1 |
| `stop` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2135` | 1 |
| `mute` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2140` | 1 |
| `unMute` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2144` | 1 |
| `setVolume` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2149` | 2 |
| `isPlaying` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2156` | 1 |
| `isStopped` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2157` | 0 |
| `isMuted` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2158` | 0 |
| `seekTo` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2160` | 1 |
| `getCurrentTime` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2171` | 1 |
| `getDuration` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2172` | 1 |
| `getPlayerState` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2173` | 1 |
| `getTitle` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2175` | 1 |
| `getId` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2176` | 1 |
| `createAudioPlayer` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2180` | 1 |
| `retryAudioPlayer` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2193` | 2 |
| `bgmFadeIn` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2204` | 20 |
| `bgmPlay` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2205` | 3 |
| `playProc` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2213` | 19 |
| `bgmFadeOut` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2325` | 12 |
| `playBgm` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:2391` | 14 |
| `loadYouTubeAPI` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:2469` | 1 |
| `initYoutubePlayer` | function | yes | yes | `ICCPlus/src/lib/store/store.svelte.ts:2482` | 8 |
| `onReady` | property-arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2490` | 6 |
| `base64ToArrayBuffer` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2513` | 0 |
| `getCtx` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:2524` | 0 |
| `initSfx` | function | yes | yes | `ICCPlus/src/lib/store/store.svelte.ts:2529` | 2 |
| `loadSfx` | function | yes | yes | `ICCPlus/src/lib/store/store.svelte.ts:2543` | 2 |
| `playSfx` | function | yes | yes | `ICCPlus/src/lib/store/store.svelte.ts:2551` | 5 |
| `playSfxOnSelect` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:2571` | 11 |
| `playSfxOnDeselect` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:2603` | 11 |
| `initStyling` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:2635` | 71 |
| `calcStackDiscount` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:2669` | 3 |
| `deleteDiscount` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:2680` | 22 |
| `emptyDiscount` | function | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:2704` | 25 |
| `fillDiscount` | function | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:2823` | 17 |
| `deselectDiscount` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:2938` | 26 |
| `selectDiscount` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:3091` | 53 |
| `expDiscount` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:3234` | 10 |
| `checkPoints` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:3252` | 47 |
| `checkAddons` | function | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:3586` | 12 |
| `setScoreValue` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:3618` | 15 |
| `cleanActivated` | function | yes | yes | `ICCPlus/src/lib/store/store.svelte.ts:3675` | 105 |
| `deselectProc` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:3678` | 16 |
| `clearProc` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:3703` | 32 |
| `selectForceActivate` | function | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:4048` | 19 |
| `deselectTempActivate` | function | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:4119` | 7 |
| `deselectForceActivate` | function | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:4146` | 16 |
| `selectForceRandomActivate` | function | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:4215` | 18 |
| `removeCount` | function | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:4293` | 12 |
| `addCount` | function | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:4350` | 16 |
| `updateCount` | function | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:4418` | 14 |
| `deselectUpdateScore` | function | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:4468` | 47 |
| `selectUpdateScore` | function | yes | yes | `ICCPlus/src/lib/store/store.svelte.ts:4892` | 51 |
| `registerPendingDeselect` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:5358` | 2 |
| `cancelPendingDeselect` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:5364` | 2 |
| `releasePendingDeselect` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:5375` | 2 |
| `registerPendingForcedDeselect` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:5379` | 5 |
| `releasePendingForcedDeselect` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:5401` | 1 |
| `cancelPendingForcedDeselect` | function | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:5423` | 5 |
| `registerPendingForcedSelection` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:5450` | 3 |
| `releasePendingForcedSelection` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:5476` | 1 |
| `cancelPendingForcedSelection` | function | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:5498` | 3 |
| `runDetachedChoiceTask` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:5518` | 3 |
| `isSameTempActivationRequest` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:5524` | 0 |
| `beginSelectionMutation` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:5534` | 0 |
| `waitForSelectionDelay` | function | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:5538` | 0 |
| `endSelectionMutation` | function | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:5551` | 0 |
| `activateTempChoices` | function | yes | yes | `ICCPlus/src/lib/store/store.svelte.ts:5569` | 12 |
| `clearWordDialog` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:5669` | 8 |
| `clearImgDialog` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:5680` | 5 |
| `openWordDialog` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:5688` | 9 |
| `openImgDialog` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:5712` | 7 |
| `delayProc` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:5733` | 1 |
| `abort` | arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:5739` | 1 |
| `cancelDelayProc` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:5752` | 0 |
| `deselectDiscountOther` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:5757` | 11 |
| `selectDiscountOther` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:5802` | 11 |
| `deselectCalculateScore` | function | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:5847` | 29 |
| `selectCalculateScore` | function | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:5937` | 23 |
| `deselectActivateOther` | function | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:6011` | 22 |
| `selectActivateOther` | function | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:6147` | 18 |
| `activateTarget` | arrow | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:6158` | 9 |
| `selectDeactivateOther` | function | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:6216` | 13 |
| `deselectMissingReq` | function | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:6275` | 14 |
| `deselectModifyPoint` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:6322` | 16 |
| `selectModifyPoint` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:6492` | 23 |
| `setVariables` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:6580` | 8 |
| `addAllowedChoice` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:6603` | 14 |
| `deselectEffectProc` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:6638` | 47 |
| `selectEffectProc` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:6865` | 48 |
| `play` | arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:6867` | 4 |
| `deselectHideContent` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:7051` | 13 |
| `selectHideContent` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:7097` | 14 |
| `selectScroll` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:7144` | 15 |
| `checkAddonDeselectable` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:7189` | 10 |
| `checkDeselectable` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:7219` | 1 |
| `checkSelectable` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:7228` | 33 |
| `addTempActivationRequest` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:7325` | 4 |
| `applyForcedActivation` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:7344` | 8 |
| `deselectObject` | function | yes | yes | `ICCPlus/src/lib/store/store.svelte.ts:7357` | 49 |
| `getDeselectSignal` | arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:7369` | 1 |
| `deselectProcess` | arrow | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:7390` | 31 |
| `selectObject` | function | yes | yes | `ICCPlus/src/lib/store/store.svelte.ts:7577` | 64 |
| `tmpAdd` | arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:7585` | 4 |
| `selectProcess` | arrow | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:7675` | 28 |
| `selectedOneMore` | function | yes | yes | `ICCPlus/src/lib/store/store.svelte.ts:7840` | 70 |
| `tmpAdd` | arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:7847` | 4 |
| `selectProcess` | arrow | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:7937` | 35 |
| `selectedOneLess` | function | yes | yes | `ICCPlus/src/lib/store/store.svelte.ts:8173` | 52 |
| `deselectProcess` | arrow | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:8202` | 28 |
| `updateScores` | function | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:8415` | 37 |
| `selectObjectL` | function | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:8676` | 52 |
| `selectedOneMoreL` | function | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:8969` | 51 |
| `selectedOneLessL` | function | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:9283` | 21 |
| `activateProc` | function | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:9336` | 16 |
| `loadActivated` | function | yes | yes | `ICCPlus/src/lib/store/store.svelte.ts:9388` | 1 |
| `duplicateRow` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:9393` | 40 |
| `getDataURL` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:9675` | 2 |
| `isDataURL` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:9680` | 2 |
| `removeNulls` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:9970` | 2 |
| `initFilterStyling` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:9988` | 21 |
| `initPrivateStyling` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:10010` | 16 |
| `compareVersion` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:10161` | 0 |
| `migrateReq` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:10187` | 12 |
| `migrateComparison` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:10188` | 11 |
| `initializeApp` | function | yes | yes | `ICCPlus/src/lib/store/store.svelte.ts:10248` | 122 |
| `waitForImagesToLoad` | function | yes | yes | `ICCPlus/src/lib/store/store.svelte.ts:11228` | 1 |
| `forceEagerImageLoading` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:11240` | 0 |
| `waitForBorderImagesToLoad` | function | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:11250` | 2 |
| `waitForRenderFrames` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:11274` | 1 |
| `next` | function | no | no | `ICCPlus/src/lib/store/store.svelte.ts:11277` | 1 |
| `findUnexportableImageUrls` | function | no | yes | `ICCPlus/src/lib/store/store.svelte.ts:11285` | 4 |
| `downloadAsImage` | function | yes | yes | `ICCPlus/src/lib/store/store.svelte.ts:11311` | 23 |
| `captureFilter` | arrow | no | no | `ICCPlus/src/lib/store/store.svelte.ts:11328` | 1 |
| `isMediaSupport` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:11474` | 1 |
| `toggleTheme` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:11485` | 2 |
| `applyTemplate` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:11528` | 6 |
| `revertTemplate` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:11537` | 7 |
| `applyWidth` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:11552` | 9 |
| `revertWidth` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:11563` | 9 |
| `applyCustomCSS` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:11579` | 5 |
| `hexToRgba` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:11600` | 1 |
| `closestByClassPrefix` | function | yes | no | `ICCPlus/src/lib/store/store.svelte.ts:11611` | 1 |
| `e` | function | no | no | `ICCPlus/src/lib/utils/canvas-size.esm.min.js:8` | 2 |
| `i` | function | no | no | `ICCPlus/src/lib/utils/canvas-size.esm.min.js:8` | 1 |
| `o` | function | no | no | `ICCPlus/src/lib/utils/canvas-size.esm.min.js:8` | 3 |
| `l` | arrow | no | no | `ICCPlus/src/lib/utils/canvas-size.esm.min.js:8` | 0 |
| `onError` | method | no | no | `ICCPlus/src/lib/utils/canvas-size.esm.min.js:8` | 1 |
| `onSuccess` | method | no | no | `ICCPlus/src/lib/utils/canvas-size.esm.min.js:8` | 1 |
| `maxArea` | method | no | no | `ICCPlus/src/lib/utils/canvas-size.esm.min.js:8` | 1 |
| `maxHeight` | method | no | no | `ICCPlus/src/lib/utils/canvas-size.esm.min.js:8` | 1 |
| `maxWidth` | method | no | no | `ICCPlus/src/lib/utils/canvas-size.esm.min.js:8` | 1 |
| `test` | method | no | no | `ICCPlus/src/lib/utils/canvas-size.esm.min.js:8` | 1 |
| `saveProcess` | function | no | no | `ICCPlus/src/lib/viewer/AppGlobalSettings.svelte:279` | 0 |
| `allowDeselectInBackpack` | function | no | no | `ICCPlus/src/lib/viewer/AppGlobalSettings.svelte:286` | 6 |
| `objectWidthClass` | function | no | no | `ICCPlus/src/lib/viewer/AppObject.svelte:33` | 8 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/viewer/AppSaveLoad.svelte:138` | 0 |
| `beforeClosed` | function | no | no | `ICCPlus/src/lib/viewer/AppSaveLoad.svelte:158` | 1 |
| `loadApp` | function | no | yes | `ICCPlus/src/lib/viewer/AppSaveLoad.svelte:163` | 3 |
| `loadAutoSave` | function | no | yes | `ICCPlus/src/lib/viewer/AppSaveLoad.svelte:169` | 3 |
| `loadLegacySave` | function | no | yes | `ICCPlus/src/lib/viewer/AppSaveLoad.svelte:175` | 4 |
| `copyBuildCode` | function | no | yes | `ICCPlus/src/lib/viewer/AppSaveLoad.svelte:182` | 8 |
| `saveApp` | function | no | no | `ICCPlus/src/lib/viewer/AppSaveLoad.svelte:197` | 5 |
| `removeSave` | function | no | no | `ICCPlus/src/lib/viewer/AppSaveLoad.svelte:219` | 1 |
| `getChoiceLabel` | function | no | no | `ICCPlus/src/lib/viewer/AppSearchForm.svelte:111` | 2 |
| `beforeClose` | function | no | no | `ICCPlus/src/lib/viewer/DlgCommon.svelte:59` | 1 |
| `action` | property-arrow | no | no | `ICCPlus/src/lib/viewer/ViewerMain.svelte:204` | 0 |
| `buildContext` | function | no | no | `ICCPlus/src/lib/viewer/ViewerMain.svelte:306` | 2 |
| `calTime` | function | no | no | `ICCPlus/src/lib/viewer/ViewerMain.svelte:313` | 0 |
| `toggleTheme` | function | no | no | `ICCPlus/src/lib/viewer/ViewerMain.svelte:323` | 1 |
| `rowWidthClass` | function | no | no | `ICCPlus/src/lib/viewer/ViewerMain.svelte:347` | 4 |
| `handlePlayButton` | function | no | no | `ICCPlus/src/lib/viewer/ViewerMain.svelte:353` | 5 |
| `handleStopButton` | function | no | no | `ICCPlus/src/lib/viewer/ViewerMain.svelte:398` | 3 |
| `handleMuteButton` | function | no | no | `ICCPlus/src/lib/viewer/ViewerMain.svelte:413` | 2 |
| `handlePlaybarDown` | function | no | no | `ICCPlus/src/lib/viewer/ViewerMain.svelte:426` | 2 |
| `handlePlaybarUp` | function | no | no | `ICCPlus/src/lib/viewer/ViewerMain.svelte:434` | 4 |
| `handleVolumebarDown` | function | no | no | `ICCPlus/src/lib/viewer/ViewerMain.svelte:446` | 0 |
| `handleVolumebarUp` | function | no | no | `ICCPlus/src/lib/viewer/ViewerMain.svelte:450` | 3 |
| `beforeunloadHandler` | arrow | no | no | `ICCPlus/src/main.ts:12` | 0 |
| `assetFileNames` | property-arrow | no | no | `ICCPlus/vite.config.desktop.ts:32` | 2 |
| `assetFileNames` | property-arrow | no | no | `ICCPlus/vite.config.ts:49` | 2 |
| `replacer` | arrow | no | no | `ICCPlus_Viewer/add-comment.js:23` | 1 |
| `getImportedChunks` | function | no | no | `ICCPlus_Viewer/build-core.js:21` | 0 |
| `visit` | function | no | no | `ICCPlus_Viewer/build-core.js:25` | 0 |
| `autoModeWatcher` | function | no | no | `ICCPlus_Viewer/src/App.svelte:27` | 1 |
| `loadImagesSequentially` | function | no | yes | `ICCPlus_Viewer/src/App.svelte:61` | 1 |
| `checkAvifSupport` | function | no | yes | `ICCPlus_Viewer/src/App.svelte:83` | 5 |
| `loadProject` | function | no | yes | `ICCPlus_Viewer/src/App.svelte:103` | 8 |
| `performSearch` | function | no | yes | `ICCPlus_Viewer/src/lib/custom/autocomplete/Autocomplete.svelte:484` | 2 |
| `selectOption` | function | no | no | `ICCPlus_Viewer/src/lib/custom/autocomplete/Autocomplete.svelte:513` | 4 |
| `deselectOption` | function | no | no | `ICCPlus_Viewer/src/lib/custom/autocomplete/Autocomplete.svelte:553` | 4 |
| `toggleOption` | function | no | no | `ICCPlus_Viewer/src/lib/custom/autocomplete/Autocomplete.svelte:578` | 2 |
| `isInViewport` | function | no | no | `ICCPlus_Viewer/src/lib/custom/autocomplete/Autocomplete.svelte:594` | 2 |
| `getActiveMenuItems` | function | no | no | `ICCPlus_Viewer/src/lib/custom/autocomplete/Autocomplete.svelte:606` | 1 |
| `handleTextfieldKeydown` | function | no | no | `ICCPlus_Viewer/src/lib/custom/autocomplete/Autocomplete.svelte:615` | 2 |
| `handleElementBlur` | function | no | yes | `ICCPlus_Viewer/src/lib/custom/autocomplete/Autocomplete.svelte:664` | 2 |
| `isInputFocused` | function | no | no | `ICCPlus_Viewer/src/lib/custom/autocomplete/Autocomplete.svelte:701` | 1 |
| `focus` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/autocomplete/Autocomplete.svelte:712` | 2 |
| `blur` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/autocomplete/Autocomplete.svelte:724` | 4 |
| `getElement` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/autocomplete/Autocomplete.svelte:740` | 1 |
| `isExpanded` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/autocomplete/Autocomplete.svelte:744` | 1 |
| `selectAll` | function | no | no | `ICCPlus_Viewer/src/lib/custom/autocomplete/Autocomplete.svelte:748` | 6 |
| `selectProc` | function | no | no | `ICCPlus_Viewer/src/lib/custom/autocomplete/Autocomplete.svelte:749` | 0 |
| `handleScroll` | function | no | no | `ICCPlus_Viewer/src/lib/custom/autocomplete/Autocomplete.svelte:779` | 0 |
| `getLabel` | function | no | no | `ICCPlus_Viewer/src/lib/custom/autocomplete/Autocomplete.svelte:786` | 0 |
| `setSelectedText` | function | no | no | `ICCPlus_Viewer/src/lib/custom/select/Option.svelte:57` | 0 |
| `getElement` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/select/Option.svelte:63` | 1 |
| `uninitializedValue` | arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:289` | 0 |
| `isUninitializedValue` | function | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:290` | 1 |
| `setSelectedText` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:629` | 1 |
| `isSelectAnchorFocused` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:632` | 0 |
| `openMenu` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:638` | 0 |
| `closeMenu` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:641` | 0 |
| `getAnchorElement` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:644` | 0 |
| `setMenuAnchorElement` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:645` | 1 |
| `setMenuAnchorCorner` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:648` | 1 |
| `setMenuWrapFocus` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:651` | 1 |
| `getSelectedIndex` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:654` | 0 |
| `setSelectedIndex` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:655` | 2 |
| `focusMenuItemAtIndex` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:661` | 1 |
| `getMenuItemCount` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:664` | 0 |
| `getMenuItemValues` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:665` | 0 |
| `getMenuItemTextAtIndex` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:666` | 1 |
| `isTypeaheadInProgress` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:667` | 0 |
| `typeaheadMatchItem` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:668` | 0 |
| `setRippleCenter` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:675` | 0 |
| `activateBottomLine` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:677` | 0 |
| `deactivateBottomLine` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:678` | 0 |
| `notifyChange` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:680` | 2 |
| `hasOutline` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:692` | 0 |
| `notchOutline` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:693` | 0 |
| `closeOutline` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:695` | 0 |
| `hasLabel` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:698` | 0 |
| `floatLabel` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:699` | 0 |
| `getLabelWidth` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:701` | 0 |
| `setLabelRequired` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:702` | 0 |
| `hasClass` | function | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:732` | 0 |
| `addClass` | function | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:738` | 0 |
| `removeClass` | function | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:744` | 0 |
| `addStyle` | function | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:750` | 2 |
| `addMenuClass` | function | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:760` | 0 |
| `removeMenuClass` | function | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:766` | 0 |
| `getSelectAnchorAttr` | function | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:772` | 1 |
| `addSelectAnchorAttr` | function | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:778` | 2 |
| `removeSelectAnchorAttr` | function | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:784` | 1 |
| `getMenuItemValues` | function | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:790` | 0 |
| `getNormalizedXCoordinate` | function | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:794` | 1 |
| `isTouchEvent` | function | no | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:806` | 0 |
| `getUseDefaultValidation` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:810` | 1 |
| `setUseDefaultValidation` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:820` | 1 |
| `focus` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:824` | 1 |
| `layout` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:828` | 1 |
| `getElement` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/select/Select.svelte:832` | 1 |
| `setContent` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/HelperText.svelte:94` | 1 |
| `hasClass` | function | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/HelperText.svelte:114` | 0 |
| `addClass` | function | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/HelperText.svelte:120` | 0 |
| `removeClass` | function | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/HelperText.svelte:126` | 0 |
| `getAttr` | function | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/HelperText.svelte:132` | 1 |
| `addAttr` | function | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/HelperText.svelte:138` | 2 |
| `removeAttr` | function | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/HelperText.svelte:144` | 1 |
| `getElement` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/HelperText.svelte:150` | 1 |
| `attachTo` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/mdc/component.ts:37` | 0 |
| `getDefaultFoundation` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/mdc/component.ts:46` | 2 |
| `addClass` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/mdc/component.ts:52` | 0 |
| `removeClass` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/mdc/component.ts:55` | 0 |
| `hasClass` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/mdc/component.ts:58` | 0 |
| `getAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/mdc/component.ts:59` | 0 |
| `setAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/mdc/component.ts:60` | 1 |
| `removeAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/mdc/component.ts:63` | 0 |
| `setContent` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/mdc/component.ts:66` | 0 |
| `addClass` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/mdc/foundation.ts:46` | 0 |
| `removeClass` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/mdc/foundation.ts:47` | 0 |
| `hasClass` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/mdc/foundation.ts:48` | 0 |
| `setAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/mdc/foundation.ts:49` | 0 |
| `getAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/mdc/foundation.ts:50` | 0 |
| `removeAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/mdc/foundation.ts:51` | 0 |
| `setContent` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/mdc/foundation.ts:52` | 0 |
| `getId` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/mdc/foundation.ts:64` | 1 |
| `isVisible` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/mdc/foundation.ts:71` | 0 |
| `setContent` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/mdc/foundation.ts:78` | 0 |
| `setValidation` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/mdc/foundation.ts:90` | 0 |
| `setValidationMsgPersistent` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/mdc/foundation.ts:103` | 0 |
| `getIsValidation` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/mdc/foundation.ts:118` | 0 |
| `getIsValidationMsgPersistent` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/mdc/foundation.ts:126` | 0 |
| `setValidity` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/mdc/foundation.ts:136` | 1 |
| `showToScreenReader` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/mdc/foundation.ts:175` | 0 |
| `hide` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/helper-text/mdc/foundation.ts:182` | 0 |
| `setContent` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/icon/Icon.svelte:89` | 1 |
| `registerInteractionHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/icon/Icon.svelte:92` | 0 |
| `deregisterInteractionHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/icon/Icon.svelte:94` | 0 |
| `notifyIconAction` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/icon/Icon.svelte:96` | 0 |
| `getAttr` | function | no | no | `ICCPlus_Viewer/src/lib/custom/select/icon/Icon.svelte:114` | 1 |
| `addAttr` | function | no | no | `ICCPlus_Viewer/src/lib/custom/select/icon/Icon.svelte:120` | 2 |
| `removeAttr` | function | no | no | `ICCPlus_Viewer/src/lib/custom/select/icon/Icon.svelte:126` | 1 |
| `getElement` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/select/icon/Icon.svelte:132` | 1 |
| `attachTo` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/icon/mdc/component.ts:37` | 0 |
| `getDefaultFoundation` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/icon/mdc/component.ts:46` | 2 |
| `getAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/icon/mdc/component.ts:52` | 0 |
| `setAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/icon/mdc/component.ts:53` | 1 |
| `removeAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/icon/mdc/component.ts:56` | 0 |
| `setContent` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/icon/mdc/component.ts:59` | 0 |
| `registerInteractionHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/icon/mdc/component.ts:62` | 0 |
| `deregisterInteractionHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/icon/mdc/component.ts:65` | 0 |
| `notifyIconAction` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/icon/mdc/component.ts:68` | 0 |
| `getAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/icon/mdc/foundation.ts:47` | 0 |
| `setAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/icon/mdc/foundation.ts:48` | 0 |
| `removeAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/icon/mdc/foundation.ts:49` | 0 |
| `setContent` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/icon/mdc/foundation.ts:50` | 0 |
| `registerInteractionHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/icon/mdc/foundation.ts:51` | 0 |
| `deregisterInteractionHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/icon/mdc/foundation.ts:52` | 0 |
| `notifyIconAction` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/icon/mdc/foundation.ts:53` | 0 |
| `init` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/icon/mdc/foundation.ts:71` | 0 |
| `destroy` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/icon/mdc/foundation.ts:82` | 0 |
| `setDisabled` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/icon/mdc/foundation.ts:91` | 0 |
| `setAriaLabel` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/icon/mdc/foundation.ts:105` | 0 |
| `setContent` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/icon/mdc/foundation.ts:109` | 0 |
| `handleInteraction` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/icon/mdc/foundation.ts:113` | 1 |
| `attachTo` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:61` | 0 |
| `initialize` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:91` | 1 |
| `initialSyncWithDOM` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:162` | 4 |
| `destroy` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:232` | 1 |
| `setValue` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:279` | 2 |
| `setSelectedIndex` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:291` | 0 |
| `layout` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:370` | 0 |
| `layoutOptions` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:378` | 1 |
| `getDefaultFoundation` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:391` | 1 |
| `menuSetup` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:407` | 0 |
| `createRipple` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:419` | 1 |
| `registerInteractionHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:426` | 0 |
| `deregisterInteractionHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:429` | 0 |
| `getSelectAdapterMethods` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:437` | 3 |
| `getMenuItemAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:440` | 0 |
| `setSelectedText` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:442` | 2 |
| `isSelectAnchorFocused` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:455` | 0 |
| `getSelectAnchorAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:456` | 0 |
| `setSelectAnchorAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:458` | 1 |
| `removeSelectAnchorAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:461` | 0 |
| `addMenuClass` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:464` | 0 |
| `removeMenuClass` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:467` | 0 |
| `openMenu` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:470` | 0 |
| `closeMenu` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:473` | 0 |
| `getAnchorElement` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:476` | 0 |
| `setMenuAnchorElement` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:478` | 0 |
| `setMenuAnchorCorner` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:481` | 0 |
| `setMenuWrapFocus` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:484` | 0 |
| `getSelectedIndex` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:487` | 1 |
| `setSelectedIndex` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:491` | 1 |
| `focusMenuItemAtIndex` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:494` | 1 |
| `getMenuItemCount` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:497` | 0 |
| `getMenuItemValues` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:499` | 0 |
| `getMenuItemTextAtIndex` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:500` | 1 |
| `isTypeaheadInProgress` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:502` | 0 |
| `typeaheadMatchItem` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:503` | 0 |
| `getCommonAdapterMethods` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:509` | 2 |
| `addClass` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:512` | 0 |
| `removeClass` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:515` | 0 |
| `hasClass` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:518` | 0 |
| `setRippleCenter` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:519` | 0 |
| `activateBottomLine` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:522` | 0 |
| `deactivateBottomLine` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:525` | 0 |
| `notifyChange` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:528` | 2 |
| `getOutlineAdapterMethods` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:544` | 0 |
| `hasOutline` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:547` | 0 |
| `notchOutline` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:548` | 0 |
| `closeOutline` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:551` | 0 |
| `getLabelAdapterMethods` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:558` | 0 |
| `hasLabel` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:561` | 0 |
| `floatLabel` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:562` | 0 |
| `getLabelWidth` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:565` | 0 |
| `setLabelRequired` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:566` | 0 |
| `getNormalizedXCoordinate` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:577` | 1 |
| `isTouchEvent` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:585` | 0 |
| `getFoundationMap` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/component.ts:592` | 0 |
| `addClass` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:55` | 0 |
| `removeClass` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:56` | 0 |
| `hasClass` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:57` | 0 |
| `activateBottomLine` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:58` | 0 |
| `deactivateBottomLine` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:59` | 0 |
| `getSelectedIndex` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:60` | 0 |
| `setSelectedIndex` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:61` | 0 |
| `hasLabel` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:62` | 0 |
| `floatLabel` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:63` | 0 |
| `getLabelWidth` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:64` | 0 |
| `setLabelRequired` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:65` | 0 |
| `hasOutline` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:66` | 0 |
| `notchOutline` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:67` | 0 |
| `closeOutline` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:68` | 0 |
| `setRippleCenter` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:69` | 0 |
| `notifyChange` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:70` | 0 |
| `setSelectedText` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:71` | 0 |
| `isSelectAnchorFocused` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:72` | 0 |
| `getSelectAnchorAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:73` | 0 |
| `setSelectAnchorAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:74` | 0 |
| `removeSelectAnchorAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:75` | 0 |
| `addMenuClass` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:76` | 0 |
| `removeMenuClass` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:77` | 0 |
| `openMenu` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:78` | 0 |
| `closeMenu` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:79` | 0 |
| `getAnchorElement` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:80` | 0 |
| `setMenuAnchorElement` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:81` | 0 |
| `setMenuAnchorCorner` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:82` | 0 |
| `setMenuWrapFocus` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:83` | 0 |
| `focusMenuItemAtIndex` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:84` | 0 |
| `getMenuItemCount` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:85` | 0 |
| `getMenuItemValues` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:86` | 0 |
| `getMenuItemTextAtIndex` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:87` | 0 |
| `isTypeaheadInProgress` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:88` | 0 |
| `typeaheadMatchItem` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:89` | 0 |
| `getSelectedIndex` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:135` | 0 |
| `setSelectedIndex` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:139` | 1 |
| `setValue` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:164` | 3 |
| `getValue` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:169` | 1 |
| `getDisabled` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:175` | 0 |
| `setDisabled` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:179` | 0 |
| `openMenu` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:204` | 0 |
| `setHelperTextContent` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:214` | 0 |
| `layout` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:224` | 0 |
| `layoutOptions` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:241` | 0 |
| `handleMenuOpened` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:251` | 0 |
| `handleMenuClosing` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:263` | 0 |
| `handleMenuClosed` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:267` | 1 |
| `handleChange` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:280` | 0 |
| `handleMenuItemAction` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:290` | 1 |
| `handleFocus` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:297` | 0 |
| `handleBlur` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:307` | 1 |
| `handleClick` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:314` | 0 |
| `handleKeydown` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:335` | 0 |
| `notchOutline` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:374` | 0 |
| `setLeadingIconAriaLabel` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:392` | 0 |
| `setLeadingIconContent` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:401` | 0 |
| `getUseDefaultValidation` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:407` | 0 |
| `setUseDefaultValidation` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:411` | 0 |
| `setValid` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:415` | 0 |
| `isValid` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:432` | 3 |
| `setRequired` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:450` | 1 |
| `getRequired` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:460` | 1 |
| `init` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:464` | 0 |
| `blur` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:481` | 1 |
| `syncHelperTextValidity` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:492` | 1 |
| `setClickDebounceTimeout` | method | no | no | `ICCPlus_Viewer/src/lib/custom/select/mdc/foundation.ts:523` | 0 |
| `getElement` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/textfield/HelperLine.svelte:30` | 1 |
| `toNumber` | function | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Input.svelte:122` | 1 |
| `isInputEvent` | function | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Input.svelte:129` | 1 |
| `valueUpdater` | function | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Input.svelte:136` | 3 |
| `changeHandler` | function | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Input.svelte:200` | 2 |
| `getAttr` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/textfield/Input.svelte:215` | 2 |
| `addAttr` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/textfield/Input.svelte:221` | 3 |
| `removeAttr` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/textfield/Input.svelte:227` | 2 |
| `focus` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/textfield/Input.svelte:233` | 1 |
| `blur` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/textfield/Input.svelte:237` | 2 |
| `getElement` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/textfield/Input.svelte:241` | 1 |
| `getElement` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/textfield/Prefix.svelte:30` | 1 |
| `getElement` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/textfield/Suffix.svelte:30` | 1 |
| `changeHandler` | function | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textarea.svelte:86` | 0 |
| `getAttr` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textarea.svelte:93` | 2 |
| `addAttr` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textarea.svelte:99` | 3 |
| `removeAttr` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textarea.svelte:105` | 2 |
| `focus` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textarea.svelte:111` | 1 |
| `blur` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textarea.svelte:115` | 2 |
| `getElement` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textarea.svelte:119` | 1 |
| `uninitializedValue` | arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:284` | 0 |
| `isUninitializedValue` | function | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:285` | 1 |
| `registerTextFieldInteractionHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:645` | 0 |
| `deregisterTextFieldInteractionHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:647` | 0 |
| `registerValidationAttributeChangeHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:649` | 1 |
| `getAttributesList` | arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:650` | 1 |
| `deregisterValidationAttributeChangeHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:666` | 0 |
| `getNativeInput` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:671` | 0 |
| `setInputAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:672` | 2 |
| `removeInputAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:675` | 1 |
| `isFocused` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:678` | 0 |
| `registerInputInteractionHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:679` | 0 |
| `deregisterInputInteractionHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:691` | 0 |
| `floatLabel` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:699` | 0 |
| `getLabelWidth` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:701` | 0 |
| `hasLabel` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:702` | 0 |
| `shakeLabel` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:703` | 0 |
| `setLabelRequired` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:705` | 0 |
| `activateLineRipple` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:709` | 0 |
| `deactivateLineRipple` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:711` | 0 |
| `setLineRippleTransformOrigin` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:713` | 0 |
| `closeOutline` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:717` | 0 |
| `hasOutline` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:718` | 0 |
| `notchOutline` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:719` | 0 |
| `hasClass` | function | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:771` | 0 |
| `addClass` | function | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:777` | 0 |
| `removeClass` | function | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:783` | 0 |
| `addStyle` | function | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:789` | 2 |
| `focus` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:799` | 1 |
| `blur` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:803` | 2 |
| `layout` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:807` | 1 |
| `getElement` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte:814` | 1 |
| `setContent` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/character-counter/CharacterCounter.svelte:56` | 1 |
| `setCounterValue` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/character-counter/CharacterCounter.svelte:59` | 0 |
| `getElement` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/textfield/character-counter/CharacterCounter.svelte:77` | 1 |
| `attachTo` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/character-counter/mdc/component.ts:37` | 0 |
| `getDefaultFoundation` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/character-counter/mdc/component.ts:46` | 1 |
| `setContent` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/character-counter/mdc/component.ts:51` | 0 |
| `setCounterValue` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/character-counter/mdc/component.ts:54` | 0 |
| `setContent` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/character-counter/mdc/foundation.ts:45` | 0 |
| `setCounterValue` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/character-counter/mdc/foundation.ts:46` | 0 |
| `setCounterValue` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/character-counter/mdc/foundation.ts:57` | 0 |
| `setContent` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/HelperText.svelte:94` | 1 |
| `hasClass` | function | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/HelperText.svelte:114` | 0 |
| `addClass` | function | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/HelperText.svelte:120` | 0 |
| `removeClass` | function | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/HelperText.svelte:126` | 0 |
| `getAttr` | function | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/HelperText.svelte:132` | 1 |
| `addAttr` | function | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/HelperText.svelte:138` | 2 |
| `removeAttr` | function | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/HelperText.svelte:144` | 1 |
| `getElement` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/HelperText.svelte:150` | 1 |
| `attachTo` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/mdc/component.ts:37` | 0 |
| `getDefaultFoundation` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/mdc/component.ts:46` | 2 |
| `addClass` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/mdc/component.ts:52` | 0 |
| `removeClass` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/mdc/component.ts:55` | 0 |
| `hasClass` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/mdc/component.ts:58` | 0 |
| `getAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/mdc/component.ts:59` | 0 |
| `setAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/mdc/component.ts:60` | 1 |
| `removeAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/mdc/component.ts:63` | 0 |
| `setContent` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/mdc/component.ts:66` | 0 |
| `addClass` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/mdc/foundation.ts:46` | 0 |
| `removeClass` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/mdc/foundation.ts:47` | 0 |
| `hasClass` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/mdc/foundation.ts:48` | 0 |
| `getAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/mdc/foundation.ts:49` | 0 |
| `setAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/mdc/foundation.ts:50` | 0 |
| `removeAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/mdc/foundation.ts:51` | 0 |
| `setContent` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/mdc/foundation.ts:52` | 0 |
| `getId` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/mdc/foundation.ts:61` | 1 |
| `isVisible` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/mdc/foundation.ts:65` | 0 |
| `setContent` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/mdc/foundation.ts:72` | 0 |
| `isPersistent` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/mdc/foundation.ts:76` | 0 |
| `setPersistent` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/mdc/foundation.ts:83` | 0 |
| `isValidation` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/mdc/foundation.ts:94` | 0 |
| `setValidation` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/mdc/foundation.ts:102` | 0 |
| `showToScreenReader` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/mdc/foundation.ts:113` | 0 |
| `setValidity` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/mdc/foundation.ts:120` | 0 |
| `hide` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/mdc/foundation.ts:151` | 0 |
| `refreshAlertRole` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/mdc/foundation.ts:155` | 0 |
| `setContent` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/icon/Icon.svelte:101` | 1 |
| `registerInteractionHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/icon/Icon.svelte:104` | 0 |
| `deregisterInteractionHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/icon/Icon.svelte:106` | 0 |
| `notifyIconAction` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/icon/Icon.svelte:108` | 0 |
| `getAttr` | function | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/icon/Icon.svelte:137` | 1 |
| `addAttr` | function | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/icon/Icon.svelte:143` | 2 |
| `removeAttr` | function | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/icon/Icon.svelte:149` | 1 |
| `getElement` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/textfield/icon/Icon.svelte:155` | 1 |
| `attachTo` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/icon/mdc/component.ts:37` | 0 |
| `getDefaultFoundation` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/icon/mdc/component.ts:46` | 2 |
| `getAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/icon/mdc/component.ts:52` | 0 |
| `setAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/icon/mdc/component.ts:53` | 1 |
| `removeAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/icon/mdc/component.ts:56` | 0 |
| `setContent` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/icon/mdc/component.ts:59` | 0 |
| `registerInteractionHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/icon/mdc/component.ts:62` | 0 |
| `deregisterInteractionHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/icon/mdc/component.ts:65` | 0 |
| `notifyIconAction` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/icon/mdc/component.ts:68` | 0 |
| `getAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/icon/mdc/foundation.ts:51` | 0 |
| `setAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/icon/mdc/foundation.ts:52` | 0 |
| `removeAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/icon/mdc/foundation.ts:53` | 0 |
| `setContent` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/icon/mdc/foundation.ts:54` | 0 |
| `registerInteractionHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/icon/mdc/foundation.ts:55` | 0 |
| `deregisterInteractionHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/icon/mdc/foundation.ts:56` | 0 |
| `notifyIconAction` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/icon/mdc/foundation.ts:57` | 0 |
| `init` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/icon/mdc/foundation.ts:73` | 0 |
| `destroy` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/icon/mdc/foundation.ts:84` | 0 |
| `setDisabled` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/icon/mdc/foundation.ts:93` | 0 |
| `setAriaLabel` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/icon/mdc/foundation.ts:107` | 0 |
| `setContent` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/icon/mdc/foundation.ts:111` | 0 |
| `handleInteraction` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/icon/mdc/foundation.ts:115` | 1 |
| `attachTo` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:72` | 0 |
| `initialize` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:92` | 1 |
| `destroy` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:176` | 0 |
| `initialSyncWithDOM` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:208` | 0 |
| `focus` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:407` | 0 |
| `layout` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:414` | 0 |
| `getDefaultFoundation` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:419` | 1 |
| `getRootAdapterMethods` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:435` | 1 |
| `addClass` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:438` | 0 |
| `removeClass` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:441` | 0 |
| `hasClass` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:444` | 0 |
| `registerTextFieldInteractionHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:445` | 0 |
| `deregisterTextFieldInteractionHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:448` | 0 |
| `registerValidationAttributeChangeHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:451` | 1 |
| `getAttributesList` | arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:452` | 1 |
| `deregisterValidationAttributeChangeHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:466` | 0 |
| `getInputAdapterMethods` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:473` | 1 |
| `getNativeInput` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:476` | 0 |
| `setInputAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:477` | 1 |
| `removeInputAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:480` | 0 |
| `isFocused` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:483` | 0 |
| `registerInputInteractionHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:484` | 0 |
| `deregisterInputInteractionHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:487` | 0 |
| `getLabelAdapterMethods` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:494` | 0 |
| `floatLabel` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:496` | 0 |
| `getLabelWidth` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:499` | 0 |
| `hasLabel` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:500` | 0 |
| `shakeLabel` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:501` | 0 |
| `setLabelRequired` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:504` | 0 |
| `getLineRippleAdapterMethods` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:510` | 0 |
| `activateLineRipple` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:512` | 0 |
| `deactivateLineRipple` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:517` | 0 |
| `setLineRippleTransformOrigin` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:522` | 0 |
| `getOutlineAdapterMethods` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:530` | 0 |
| `closeOutline` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:532` | 0 |
| `hasOutline` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:535` | 0 |
| `notchOutline` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:536` | 0 |
| `getFoundationMap` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:545` | 0 |
| `createRipple` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:562` | 1 |
| `isSurfaceActive` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:576` | 0 |
| `registerInteractionHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:577` | 0 |
| `deregisterInteractionHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/component.ts:580` | 0 |
| `addClass` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:88` | 0 |
| `removeClass` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:89` | 0 |
| `hasClass` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:90` | 0 |
| `setInputAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:91` | 0 |
| `removeInputAttr` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:92` | 0 |
| `registerTextFieldInteractionHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:93` | 0 |
| `deregisterTextFieldInteractionHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:94` | 0 |
| `registerInputInteractionHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:95` | 0 |
| `deregisterInputInteractionHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:96` | 0 |
| `registerValidationAttributeChangeHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:97` | 0 |
| `deregisterValidationAttributeChangeHandler` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:99` | 0 |
| `getNativeInput` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:100` | 0 |
| `isFocused` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:101` | 0 |
| `activateLineRipple` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:102` | 0 |
| `deactivateLineRipple` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:103` | 0 |
| `setLineRippleTransformOrigin` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:104` | 0 |
| `shakeLabel` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:105` | 0 |
| `floatLabel` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:106` | 0 |
| `setLabelRequired` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:107` | 0 |
| `hasLabel` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:108` | 0 |
| `getLabelWidth` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:109` | 0 |
| `hasOutline` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:110` | 0 |
| `notchOutline` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:111` | 0 |
| `closeOutline` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:112` | 0 |
| `init` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:176` | 2 |
| `destroy` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:217` | 1 |
| `handleTextFieldInteraction` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:250` | 0 |
| `handleValidationAttributeChange` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:261` | 1 |
| `notchOutline` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:279` | 0 |
| `activateFocus` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:295` | 0 |
| `setTransformOrigin` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:319` | 1 |
| `handleInput` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:337` | 0 |
| `autoCompleteFocus` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:346` | 0 |
| `deactivateFocus` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:355` | 0 |
| `getValue` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:372` | 1 |
| `setValue` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:379` | 2 |
| `isValid` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:404` | 0 |
| `setValid` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:411` | 0 |
| `setValidateOnValueChange` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:425` | 0 |
| `getValidateOnValueChange` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:433` | 0 |
| `setUseNativeValidation` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:443` | 0 |
| `isDisabled` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:447` | 0 |
| `setDisabled` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:454` | 0 |
| `setHelperTextContent` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:462` | 0 |
| `setLeadingIconAriaLabel` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:471` | 0 |
| `setLeadingIconContent` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:480` | 0 |
| `setTrailingIconAriaLabel` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:489` | 0 |
| `setTrailingIconContent` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:498` | 0 |
| `setcharacterCounter` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:508` | 1 |
| `isBadInput` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:527` | 0 |
| `isNativeInputValid` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:535` | 0 |
| `styleValidity` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:542` | 1 |
| `styleFocused` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:573` | 0 |
| `styleDisabled` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:585` | 0 |
| `styleFloating` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:606` | 0 |
| `getNativeInput` | method | no | no | `ICCPlus_Viewer/src/lib/custom/textfield/mdc/foundation.ts:619` | 3 |
| `tooltip` | function | yes | no | `ICCPlus_Viewer/src/lib/custom/tooltip/store.svelte.ts:18` | 6 |
| `show` | function | no | no | `ICCPlus_Viewer/src/lib/custom/tooltip/store.svelte.ts:21` | 5 |
| `hide` | function | no | no | `ICCPlus_Viewer/src/lib/custom/tooltip/store.svelte.ts:41` | 0 |
| `destroy` | method | no | no | `ICCPlus_Viewer/src/lib/custom/tooltip/store.svelte.ts:55` | 1 |
| `getSelectedObjectName` | function | no | no | `ICCPlus_Viewer/src/lib/shared/AppBuildForm.svelte:69` | 13 |
| `compressString` | function | no | yes | `ICCPlus_Viewer/src/lib/shared/AppBuildForm.svelte:145` | 0 |
| `decompressString` | function | no | yes | `ICCPlus_Viewer/src/lib/shared/AppBuildForm.svelte:158` | 0 |
| `loadBuild` | function | no | yes | `ICCPlus_Viewer/src/lib/shared/AppBuildForm.svelte:167` | 0 |
| `renderIcon` | function | no | no | `ICCPlus_Viewer/src/lib/shared/AppPointBar.svelte:72` | 8 |
| `addonWidthClass` | function | no | no | `ICCPlus_Viewer/src/lib/shared/ViewAddon.svelte:621` | 4 |
| `copyTooltip` | function | no | no | `ICCPlus_Viewer/src/lib/shared/ViewAddon.svelte:642` | 4 |
| `getRadius` | function | no | no | `ICCPlus_Viewer/src/lib/shared/ViewAddon.svelte:654` | 5 |
| `handleCounter` | function | no | yes | `ICCPlus_Viewer/src/lib/shared/ViewAddon.svelte:694` | 12 |
| `activateObject` | function | no | no | `ICCPlus_Viewer/src/lib/shared/ViewAddon.svelte:717` | 17 |
| `clickCounterPlus` | function | no | no | `ICCPlus_Viewer/src/lib/shared/ViewMultiChoice.svelte:95` | 0 |
| `clickCounterMinus` | function | no | no | `ICCPlus_Viewer/src/lib/shared/ViewMultiChoice.svelte:99` | 0 |
| `handleSliderUp` | function | no | yes | `ICCPlus_Viewer/src/lib/shared/ViewMultiChoice.svelte:103` | 1 |
| `blur` | arrow | no | no | `ICCPlus_Viewer/src/lib/shared/ViewMultiChoice.svelte:104` | 1 |
| `clickNumber` | function | no | no | `ICCPlus_Viewer/src/lib/shared/ViewMultiChoice.svelte:130` | 4 |
| `handleManually` | function | no | yes | `ICCPlus_Viewer/src/lib/shared/ViewMultiChoice.svelte:138` | 2 |
| `setFilters` | function | no | no | `ICCPlus_Viewer/src/lib/shared/ViewObject.svelte:538` | 82 |
| `objectWidthClass` | function | no | no | `ICCPlus_Viewer/src/lib/shared/ViewObject.svelte:651` | 8 |
| `handleCounter` | function | no | yes | `ICCPlus_Viewer/src/lib/shared/ViewObject.svelte:674` | 11 |
| `activateObject` | function | no | no | `ICCPlus_Viewer/src/lib/shared/ViewObject.svelte:698` | 17 |
| `copyTooltip` | function | no | no | `ICCPlus_Viewer/src/lib/shared/ViewObject.svelte:735` | 5 |
| `deselectAll` | function | no | yes | `ICCPlus_Viewer/src/lib/shared/ViewRow.svelte:207` | 7 |
| `buttonActivate` | function | no | no | `ICCPlus_Viewer/src/lib/shared/ViewRow.svelte:236` | 38 |
| `copyTooltip` | function | no | no | `ICCPlus_Viewer/src/lib/shared/ViewRow.svelte:383` | 5 |
| `isPointtypeActivated` | function | no | no | `ICCPlus_Viewer/src/lib/shared/ViewScore.svelte:274` | 7 |
| `ready` | method | no | no | `ICCPlus_Viewer/src/lib/store/ImageUpload.svelte:196` | 2 |
| `setCropPosition` | function | no | no | `ICCPlus_Viewer/src/lib/store/ImageUpload.svelte:232` | 1 |
| `beforeClose` | function | no | no | `ICCPlus_Viewer/src/lib/store/ImageUpload.svelte:281` | 0 |
| `redraw` | function | no | no | `ICCPlus_Viewer/src/lib/store/ImageUpload.svelte:286` | 1 |
| `compressImage` | function | no | no | `ICCPlus_Viewer/src/lib/store/ImageUpload.svelte:293` | 1 |
| `changeAspect` | function | no | no | `ICCPlus_Viewer/src/lib/store/ImageUpload.svelte:299` | 2 |
| `cropImage` | function | no | no | `ICCPlus_Viewer/src/lib/store/ImageUpload.svelte:306` | 2 |
| `drawImage` | function | no | no | `ICCPlus_Viewer/src/lib/store/ImageUpload.svelte:314` | 0 |
| `processNextImage` | function | no | no | `ICCPlus_Viewer/src/lib/store/ImageUpload.svelte:321` | 2 |
| `setImage` | function | no | no | `ICCPlus_Viewer/src/lib/store/ImageUpload.svelte:352` | 1 |
| `getImage` | function | no | no | `ICCPlus_Viewer/src/lib/store/ImageUpload.svelte:363` | 0 |
| `initAspect` | function | no | no | `ICCPlus_Viewer/src/lib/store/ImageUpload.svelte:370` | 5 |
| `setAspectWidth` | function | no | no | `ICCPlus_Viewer/src/lib/store/ImageUpload.svelte:400` | 4 |
| `setAspectHeight` | function | no | no | `ICCPlus_Viewer/src/lib/store/ImageUpload.svelte:427` | 4 |
| `updateStrings` | function | no | no | `ICCPlus_Viewer/src/lib/store/PictureInput.svelte:244` | 0 |
| `onClick` | function | no | no | `ICCPlus_Viewer/src/lib/store/PictureInput.svelte:254` | 0 |
| `onResize` | function | no | no | `ICCPlus_Viewer/src/lib/store/PictureInput.svelte:261` | 0 |
| `onDragEnter` | function | no | no | `ICCPlus_Viewer/src/lib/store/PictureInput.svelte:267` | 0 |
| `onDragLeave` | function | no | no | `ICCPlus_Viewer/src/lib/store/PictureInput.svelte:272` | 0 |
| `onFileDrop` | function | no | no | `ICCPlus_Viewer/src/lib/store/PictureInput.svelte:277` | 0 |
| `onFileChange` | function | no | no | `ICCPlus_Viewer/src/lib/store/PictureInput.svelte:282` | 3 |
| `loadImage` | function | no | no | `ICCPlus_Viewer/src/lib/store/PictureInput.svelte:340` | 2 |
| `drawImage` | function | no | no | `ICCPlus_Viewer/src/lib/store/PictureInput.svelte:364` | 3 |
| `selectImage` | function | no | no | `ICCPlus_Viewer/src/lib/store/PictureInput.svelte:408` | 0 |
| `removeImage` | function | no | no | `ICCPlus_Viewer/src/lib/store/PictureInput.svelte:412` | 5 |
| `rotateImage` | function | no | no | `ICCPlus_Viewer/src/lib/store/PictureInput.svelte:432` | 0 |
| `resizeCanvas` | function | no | no | `ICCPlus_Viewer/src/lib/store/PictureInput.svelte:441` | 1 |
| `getOrientation` | function | no | no | `ICCPlus_Viewer/src/lib/store/PictureInput.svelte:454` | 0 |
| `switchCanvasOrientation` | function | no | no | `ICCPlus_Viewer/src/lib/store/PictureInput.svelte:460` | 0 |
| `rotateCanvas` | function | no | no | `ICCPlus_Viewer/src/lib/store/PictureInput.svelte:466` | 0 |
| `setOrientation` | function | no | no | `ICCPlus_Viewer/src/lib/store/PictureInput.svelte:471` | 0 |
| `getEXIFOrientation` | function | no | no | `ICCPlus_Viewer/src/lib/store/PictureInput.svelte:482` | 0 |
| `preloadImage` | function | no | no | `ICCPlus_Viewer/src/lib/store/PictureInput.svelte:514` | 4 |
| `update` | arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:799` | 0 |
| `getSearchables` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:811` | 1 |
| `createCyoaPlusDB` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:819` | 0 |
| `getOldDB` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:844` | 0 |
| `getDB` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:853` | 8 |
| `delay` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:1100` | 1 |
| `cleanup` | arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:1109` | 0 |
| `onAbort` | arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:1114` | 0 |
| `buildAutoSave` | function | yes | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:1128` | 11 |
| `saveToSlot` | function | yes | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:1177` | 5 |
| `deleteSlot` | function | yes | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:1197` | 5 |
| `loadFromSlot` | function | yes | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:1217` | 1 |
| `initBuildSaves` | function | yes | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:1228` | 7 |
| `getSelectedObjectId` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:1272` | 22 |
| `getTimestamp` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:1352` | 1 |
| `getChoiceLabel` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:1364` | 5 |
| `getReqText` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:1377` | 18 |
| `getChoiceTitle` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:1468` | 5 |
| `checkInitId` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:1476` | 1 |
| `generateId` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:1480` | 5 |
| `objectWidthToNum` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:1497` | 1 |
| `widthToNum` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:1515` | 1 |
| `fixedWidth` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:1539` | 1 |
| `checkWordChange` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:1559` | 4 |
| `getCombinedRegex` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:1568` | 3 |
| `replaceText` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:1576` | 14 |
| `getStyling` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:1604` | 16 |
| `checkDupId` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:1696` | 2 |
| `checkPointEnable` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:1704` | 8 |
| `checkActivated` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:1722` | 2 |
| `getPriority` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:1732` | 2 |
| `evaluateNode` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:1745` | 3 |
| `getMoreValue` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:1762` | 21 |
| `checkReq` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:1817` | 38 |
| `checkRequirements` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2017` | 2 |
| `wrapYoutubePlayer` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2037` | 4 |
| `load` | method | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2040` | 1 |
| `play` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2049` | 0 |
| `pause` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2050` | 0 |
| `stop` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2051` | 0 |
| `mute` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2052` | 0 |
| `unMute` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2053` | 0 |
| `setVolume` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2055` | 0 |
| `isPlaying` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2057` | 0 |
| `isStopped` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2058` | 0 |
| `isMuted` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2059` | 0 |
| `seekTo` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2061` | 0 |
| `getCurrentTime` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2066` | 0 |
| `getDuration` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2067` | 0 |
| `getPlayerState` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2068` | 0 |
| `getTitle` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2070` | 1 |
| `getId` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2072` | 0 |
| `wrapAudioPlayer` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2076` | 6 |
| `load` | method | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2097` | 2 |
| `play` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2105` | 1 |
| `pause` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2110` | 1 |
| `stop` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2111` | 1 |
| `mute` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2116` | 1 |
| `unMute` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2120` | 1 |
| `setVolume` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2125` | 2 |
| `isPlaying` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2132` | 1 |
| `isStopped` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2133` | 0 |
| `isMuted` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2134` | 0 |
| `seekTo` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2136` | 1 |
| `getCurrentTime` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2147` | 1 |
| `getDuration` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2148` | 1 |
| `getPlayerState` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2149` | 1 |
| `getTitle` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2151` | 1 |
| `getId` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2152` | 1 |
| `createAudioPlayer` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2156` | 1 |
| `retryAudioPlayer` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2169` | 2 |
| `bgmFadeIn` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2180` | 20 |
| `bgmPlay` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2181` | 3 |
| `playProc` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2189` | 19 |
| `bgmFadeOut` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2301` | 12 |
| `playBgm` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2367` | 14 |
| `loadYouTubeAPI` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2445` | 1 |
| `initYoutubePlayer` | function | yes | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2458` | 8 |
| `onReady` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2466` | 6 |
| `base64ToArrayBuffer` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2489` | 0 |
| `getCtx` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2500` | 0 |
| `initSfx` | function | yes | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2505` | 2 |
| `loadSfx` | function | yes | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2519` | 2 |
| `playSfx` | function | yes | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2527` | 5 |
| `playSfxOnSelect` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2547` | 11 |
| `playSfxOnDeselect` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2579` | 11 |
| `initStyling` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2611` | 71 |
| `calcStackDiscount` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2645` | 3 |
| `deleteDiscount` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2656` | 22 |
| `emptyDiscount` | function | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2680` | 25 |
| `fillDiscount` | function | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2799` | 17 |
| `deselectDiscount` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:2914` | 26 |
| `selectDiscount` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:3067` | 53 |
| `expDiscount` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:3210` | 10 |
| `checkPoints` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:3228` | 47 |
| `checkAddons` | function | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:3562` | 12 |
| `setScoreValue` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:3594` | 15 |
| `cleanActivated` | function | yes | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:3651` | 105 |
| `deselectProc` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:3654` | 16 |
| `clearProc` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:3679` | 32 |
| `selectForceActivate` | function | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:4024` | 19 |
| `deselectTempActivate` | function | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:4095` | 7 |
| `deselectForceActivate` | function | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:4122` | 16 |
| `selectForceRandomActivate` | function | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:4191` | 18 |
| `removeCount` | function | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:4269` | 12 |
| `addCount` | function | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:4326` | 16 |
| `updateCount` | function | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:4394` | 14 |
| `deselectUpdateScore` | function | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:4444` | 47 |
| `selectUpdateScore` | function | yes | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:4868` | 51 |
| `registerPendingDeselect` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:5334` | 2 |
| `cancelPendingDeselect` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:5340` | 2 |
| `releasePendingDeselect` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:5351` | 2 |
| `registerPendingForcedDeselect` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:5355` | 5 |
| `releasePendingForcedDeselect` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:5377` | 1 |
| `cancelPendingForcedDeselect` | function | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:5399` | 5 |
| `registerPendingForcedSelection` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:5426` | 3 |
| `releasePendingForcedSelection` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:5452` | 1 |
| `cancelPendingForcedSelection` | function | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:5474` | 3 |
| `runDetachedChoiceTask` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:5494` | 3 |
| `isSameTempActivationRequest` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:5500` | 0 |
| `beginSelectionMutation` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:5510` | 0 |
| `waitForSelectionDelay` | function | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:5514` | 0 |
| `endSelectionMutation` | function | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:5527` | 0 |
| `activateTempChoices` | function | yes | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:5545` | 12 |
| `clearWordDialog` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:5645` | 8 |
| `clearImgDialog` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:5656` | 5 |
| `openWordDialog` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:5664` | 9 |
| `openImgDialog` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:5688` | 7 |
| `delayProc` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:5709` | 1 |
| `abort` | arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:5715` | 1 |
| `cancelDelayProc` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:5728` | 0 |
| `deselectDiscountOther` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:5733` | 11 |
| `selectDiscountOther` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:5778` | 11 |
| `deselectCalculateScore` | function | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:5823` | 29 |
| `selectCalculateScore` | function | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:5913` | 23 |
| `deselectActivateOther` | function | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:5987` | 22 |
| `selectActivateOther` | function | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:6123` | 18 |
| `activateTarget` | arrow | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:6134` | 9 |
| `selectDeactivateOther` | function | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:6192` | 13 |
| `deselectMissingReq` | function | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:6251` | 14 |
| `deselectModifyPoint` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:6298` | 16 |
| `selectModifyPoint` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:6468` | 23 |
| `setVariables` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:6556` | 8 |
| `addAllowedChoice` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:6579` | 14 |
| `deselectEffectProc` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:6614` | 47 |
| `selectEffectProc` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:6841` | 48 |
| `play` | arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:6843` | 4 |
| `deselectHideContent` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:7027` | 13 |
| `selectHideContent` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:7073` | 14 |
| `selectScroll` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:7120` | 15 |
| `checkAddonDeselectable` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:7165` | 10 |
| `checkDeselectable` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:7195` | 1 |
| `checkSelectable` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:7204` | 33 |
| `addTempActivationRequest` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:7301` | 4 |
| `applyForcedActivation` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:7320` | 8 |
| `deselectObject` | function | yes | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:7333` | 49 |
| `getDeselectSignal` | arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:7345` | 1 |
| `deselectProcess` | arrow | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:7366` | 31 |
| `selectObject` | function | yes | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:7553` | 64 |
| `tmpAdd` | arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:7561` | 4 |
| `selectProcess` | arrow | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:7651` | 28 |
| `selectedOneMore` | function | yes | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:7816` | 70 |
| `tmpAdd` | arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:7823` | 4 |
| `selectProcess` | arrow | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:7913` | 35 |
| `selectedOneLess` | function | yes | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:8149` | 52 |
| `deselectProcess` | arrow | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:8178` | 28 |
| `updateScores` | function | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:8391` | 37 |
| `selectObjectL` | function | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:8652` | 52 |
| `selectedOneMoreL` | function | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:8945` | 51 |
| `selectedOneLessL` | function | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:9259` | 21 |
| `activateProc` | function | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:9312` | 16 |
| `loadActivated` | function | yes | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:9364` | 1 |
| `duplicateRow` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:9369` | 40 |
| `getDataURL` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:9651` | 2 |
| `isDataURL` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:9656` | 2 |
| `isAvif` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:9661` | 2 |
| `removeNulls` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:9950` | 2 |
| `initFilterStyling` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:9968` | 21 |
| `initPrivateStyling` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:9990` | 16 |
| `compareVersion` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:10141` | 0 |
| `migrateReq` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:10167` | 12 |
| `migrateComparison` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:10168` | 11 |
| `initializeApp` | function | yes | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:10228` | 118 |
| `waitForImagesToLoad` | function | yes | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:11170` | 1 |
| `forceEagerImageLoading` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:11182` | 0 |
| `waitForBorderImagesToLoad` | function | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:11192` | 2 |
| `waitForRenderFrames` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:11216` | 1 |
| `next` | function | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:11219` | 1 |
| `findUnexportableImageUrls` | function | no | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:11227` | 4 |
| `downloadAsImage` | function | yes | yes | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:11253` | 23 |
| `captureFilter` | arrow | no | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:11270` | 1 |
| `isMediaSupport` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:11416` | 1 |
| `toggleTheme` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:11427` | 2 |
| `applyTemplate` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:11470` | 6 |
| `revertTemplate` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:11479` | 7 |
| `applyWidth` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:11494` | 9 |
| `revertWidth` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:11505` | 9 |
| `applyCustomCSS` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:11521` | 5 |
| `hexToRgba` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:11542` | 1 |
| `closestByClassPrefix` | function | yes | no | `ICCPlus_Viewer/src/lib/store/store.svelte.ts:11553` | 1 |
| `e` | function | no | no | `ICCPlus_Viewer/src/lib/utils/canvas-size.esm.min.js:9` | 2 |
| `i` | function | no | no | `ICCPlus_Viewer/src/lib/utils/canvas-size.esm.min.js:9` | 1 |
| `o` | function | no | no | `ICCPlus_Viewer/src/lib/utils/canvas-size.esm.min.js:9` | 3 |
| `l` | arrow | no | no | `ICCPlus_Viewer/src/lib/utils/canvas-size.esm.min.js:9` | 0 |
| `onError` | method | no | no | `ICCPlus_Viewer/src/lib/utils/canvas-size.esm.min.js:9` | 1 |
| `onSuccess` | method | no | no | `ICCPlus_Viewer/src/lib/utils/canvas-size.esm.min.js:9` | 1 |
| `maxArea` | method | no | no | `ICCPlus_Viewer/src/lib/utils/canvas-size.esm.min.js:9` | 1 |
| `maxHeight` | method | no | no | `ICCPlus_Viewer/src/lib/utils/canvas-size.esm.min.js:9` | 1 |
| `maxWidth` | method | no | no | `ICCPlus_Viewer/src/lib/utils/canvas-size.esm.min.js:9` | 1 |
| `test` | method | no | no | `ICCPlus_Viewer/src/lib/utils/canvas-size.esm.min.js:9` | 1 |
| `saveProcess` | function | no | no | `ICCPlus_Viewer/src/lib/viewer/AppGlobalSettings.svelte:279` | 0 |
| `allowDeselectInBackpack` | function | no | no | `ICCPlus_Viewer/src/lib/viewer/AppGlobalSettings.svelte:286` | 6 |
| `beforeClose` | function | no | no | `ICCPlus_Viewer/src/lib/viewer/AppGlobalSettings.svelte:297` | 13 |
| `objectWidthClass` | function | no | no | `ICCPlus_Viewer/src/lib/viewer/AppObject.svelte:33` | 8 |
| `action` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/viewer/AppSaveLoad.svelte:138` | 0 |
| `beforeClosed` | function | no | no | `ICCPlus_Viewer/src/lib/viewer/AppSaveLoad.svelte:158` | 1 |
| `loadApp` | function | no | yes | `ICCPlus_Viewer/src/lib/viewer/AppSaveLoad.svelte:163` | 3 |
| `loadAutoSave` | function | no | yes | `ICCPlus_Viewer/src/lib/viewer/AppSaveLoad.svelte:169` | 3 |
| `loadLegacySave` | function | no | yes | `ICCPlus_Viewer/src/lib/viewer/AppSaveLoad.svelte:175` | 4 |
| `copyBuildCode` | function | no | yes | `ICCPlus_Viewer/src/lib/viewer/AppSaveLoad.svelte:182` | 8 |
| `saveApp` | function | no | no | `ICCPlus_Viewer/src/lib/viewer/AppSaveLoad.svelte:197` | 5 |
| `removeSave` | function | no | no | `ICCPlus_Viewer/src/lib/viewer/AppSaveLoad.svelte:219` | 1 |
| `getChoiceLabel` | function | no | no | `ICCPlus_Viewer/src/lib/viewer/AppSearchForm.svelte:111` | 2 |
| `beforeClose` | function | no | no | `ICCPlus_Viewer/src/lib/viewer/DlgCommon.svelte:59` | 1 |
| `action` | property-arrow | no | no | `ICCPlus_Viewer/src/lib/viewer/ViewerMain.svelte:178` | 0 |
| `buildContext` | function | no | no | `ICCPlus_Viewer/src/lib/viewer/ViewerMain.svelte:275` | 2 |
| `calTime` | function | no | no | `ICCPlus_Viewer/src/lib/viewer/ViewerMain.svelte:282` | 0 |
| `toggleTheme` | function | no | no | `ICCPlus_Viewer/src/lib/viewer/ViewerMain.svelte:292` | 1 |
| `rowWidthClass` | function | no | no | `ICCPlus_Viewer/src/lib/viewer/ViewerMain.svelte:316` | 4 |
| `handlePlayButton` | function | no | no | `ICCPlus_Viewer/src/lib/viewer/ViewerMain.svelte:322` | 5 |
| `handleStopButton` | function | no | no | `ICCPlus_Viewer/src/lib/viewer/ViewerMain.svelte:367` | 3 |
| `handleMuteButton` | function | no | no | `ICCPlus_Viewer/src/lib/viewer/ViewerMain.svelte:382` | 2 |
| `handlePlaybarDown` | function | no | no | `ICCPlus_Viewer/src/lib/viewer/ViewerMain.svelte:395` | 2 |
| `handlePlaybarUp` | function | no | no | `ICCPlus_Viewer/src/lib/viewer/ViewerMain.svelte:403` | 4 |
| `handleVolumebarDown` | function | no | no | `ICCPlus_Viewer/src/lib/viewer/ViewerMain.svelte:415` | 0 |
| `handleVolumebarUp` | function | no | no | `ICCPlus_Viewer/src/lib/viewer/ViewerMain.svelte:419` | 3 |
| `beforeunloadHandler` | arrow | no | no | `ICCPlus_Viewer/src/main.ts:12` | 0 |
| `assetFileNames` | property-arrow | no | no | `ICCPlus_Viewer/vite.config.local.ts:25` | 2 |
| `assetFileNames` | property-arrow | no | no | `ICCPlus_Viewer/vite.config.ts:50` | 2 |

## Svelte components

| Component | Lines | Model fields | Extracted UI labels |
| --- | ---: | ---: | ---: |
| `ICCPlus/src/App.svelte` | 173 | 17 | 4 |
| `ICCPlus/src/lib/creator/AppButtonSettings.svelte` | 181 | 21 | 8 |
| `ICCPlus/src/lib/creator/AppCreateMultipleChoice.svelte` | 40 | 5 | 4 |
| `ICCPlus/src/lib/creator/AppCustomCSS.svelte` | 76 | 11 | 3 |
| `ICCPlus/src/lib/creator/AppDesign.svelte` | 206 | 25 | 4 |
| `ICCPlus/src/lib/creator/AppFeature.svelte` | 117 | 21 | 2 |
| `ICCPlus/src/lib/creator/AppGlobalSettings.svelte` | 650 | 64 | 14 |
| `ICCPlus/src/lib/creator/AppObject.svelte` | 64 | 26 | 0 |
| `ICCPlus/src/lib/creator/AppObjectList.svelte` | 100 | 15 | 2 |
| `ICCPlus/src/lib/creator/AppObjectSettings.svelte` | 402 | 65 | 8 |
| `ICCPlus/src/lib/creator/AppProjectStats.svelte` | 210 | 13 | 2 |
| `ICCPlus/src/lib/creator/AppRequirement.svelte` | 268 | 39 | 11 |
| `ICCPlus/src/lib/creator/AppRow.svelte` | 267 | 70 | 1 |
| `ICCPlus/src/lib/creator/AppRowList.svelte` | 119 | 20 | 2 |
| `ICCPlus/src/lib/creator/AppRowSettings.svelte` | 455 | 57 | 11 |
| `ICCPlus/src/lib/creator/AppSaveLoad.svelte` | 761 | 59 | 7 |
| `ICCPlus/src/lib/creator/AppSearchForm.svelte` | 124 | 19 | 2 |
| `ICCPlus/src/lib/creator/AppViewerConfig.svelte` | 196 | 27 | 6 |
| `ICCPlus/src/lib/creator/CreatorMain.svelte` | 1063 | 139 | 6 |
| `ICCPlus/src/lib/creator/Design/AppAddonDesign.svelte` | 355 | 60 | 27 |
| `ICCPlus/src/lib/creator/Design/AppAddonImage.svelte` | 192 | 35 | 13 |
| `ICCPlus/src/lib/creator/Design/AppBackground.svelte` | 251 | 33 | 2 |
| `ICCPlus/src/lib/creator/Design/AppBackpack.svelte` | 99 | 19 | 3 |
| `ICCPlus/src/lib/creator/Design/AppChoiceDesign.svelte` | 297 | 54 | 27 |
| `ICCPlus/src/lib/creator/Design/AppChoiceImage.svelte` | 179 | 36 | 13 |
| `ICCPlus/src/lib/creator/Design/AppFilter.svelte` | 442 | 104 | 10 |
| `ICCPlus/src/lib/creator/Design/AppMultiChoice.svelte` | 131 | 17 | 4 |
| `ICCPlus/src/lib/creator/Design/AppPointbar.svelte` | 139 | 30 | 8 |
| `ICCPlus/src/lib/creator/Design/AppRowDesign.svelte` | 268 | 57 | 34 |
| `ICCPlus/src/lib/creator/Design/AppRowImage.svelte` | 178 | 34 | 13 |
| `ICCPlus/src/lib/creator/Design/AppText.svelte` | 278 | 49 | 4 |
| `ICCPlus/src/lib/creator/DlgBackpack.svelte` | 79 | 26 | 2 |
| `ICCPlus/src/lib/creator/DlgCommon.svelte` | 70 | 11 | 3 |
| `ICCPlus/src/lib/creator/EditObject.svelte` | 2232 | 237 | 43 |
| `ICCPlus/src/lib/creator/EditRow.svelte` | 517 | 96 | 13 |
| `ICCPlus/src/lib/creator/Features/AppBackpack.svelte` | 372 | 69 | 3 |
| `ICCPlus/src/lib/creator/Features/AppCategories.svelte` | 305 | 34 | 3 |
| `ICCPlus/src/lib/creator/Features/AppDefaults.svelte` | 412 | 47 | 23 |
| `ICCPlus/src/lib/creator/Features/AppDesignGroups.svelte` | 438 | 38 | 6 |
| `ICCPlus/src/lib/creator/Features/AppGlobalRequirements.svelte` | 322 | 28 | 8 |
| `ICCPlus/src/lib/creator/Features/AppGroups.svelte` | 418 | 33 | 6 |
| `ICCPlus/src/lib/creator/Features/AppIdSearch.svelte` | 131 | 15 | 3 |
| `ICCPlus/src/lib/creator/Features/AppPointSettings.svelte` | 258 | 35 | 5 |
| `ICCPlus/src/lib/creator/Features/AppPoints.svelte` | 416 | 45 | 14 |
| `ICCPlus/src/lib/creator/Features/AppPrivateDesign.svelte` | 237 | 39 | 4 |
| `ICCPlus/src/lib/creator/Features/AppSoundEffects.svelte` | 309 | 31 | 6 |
| `ICCPlus/src/lib/creator/Features/AppSymbols.svelte` | 235 | 25 | 5 |
| `ICCPlus/src/lib/creator/Features/AppTemplates.svelte` | 1651 | 206 | 10 |
| `ICCPlus/src/lib/creator/Features/AppVariables.svelte` | 251 | 24 | 6 |
| `ICCPlus/src/lib/creator/Features/AppWords.svelte` | 251 | 24 | 6 |
| `ICCPlus/src/lib/creator/Object/EditAddon.svelte` | 1695 | 179 | 38 |
| `ICCPlus/src/lib/creator/Object/EditDesignGroup.svelte` | 48 | 9 | 1 |
| `ICCPlus/src/lib/creator/Object/EditGroup.svelte` | 49 | 9 | 1 |
| `ICCPlus/src/lib/creator/Object/EditInnerReq.svelte` | 350 | 33 | 10 |
| `ICCPlus/src/lib/creator/Object/EditRequired.svelte` | 126 | 28 | 4 |
| `ICCPlus/src/lib/creator/Object/EditScore.svelte` | 309 | 47 | 11 |
| `ICCPlus/src/lib/custom/accordion/Accordion.svelte` | 145 | 5 | 0 |
| `ICCPlus/src/lib/custom/accordion/Header.svelte` | 162 | 6 | 0 |
| `ICCPlus/src/lib/custom/accordion/Panel.svelte` | 249 | 6 | 0 |
| `ICCPlus/src/lib/custom/autocomplete/Autocomplete.svelte` | 790 | 24 | 0 |
| `ICCPlus/src/lib/custom/chip-input/ChipInput.svelte` | 450 | 10 | 0 |
| `ICCPlus/src/lib/custom/select/Option.svelte` | 67 | 4 | 0 |
| `ICCPlus/src/lib/custom/select/Select.svelte` | 836 | 21 | 0 |
| `ICCPlus/src/lib/custom/select/helper-text/HelperText.svelte` | 154 | 7 | 0 |
| `ICCPlus/src/lib/custom/select/icon/Icon.svelte` | 136 | 7 | 0 |
| `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/ColorPicker.svelte` | 513 | 15 | 1 |
| `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/Picker.svelte` | 177 | 7 | 0 |
| `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/variant/accessibility/A11yHorizontalWrapper.svelte` | 90 | 10 | 1 |
| `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/variant/accessibility/A11yNotice.svelte` | 124 | 11 | 0 |
| `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/variant/accessibility/A11ySingleNotice.svelte` | 99 | 8 | 0 |
| `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/variant/chrome-picker/Wrapper.svelte` | 72 | 8 | 1 |
| `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/variant/default/Input.svelte` | 105 | 8 | 0 |
| `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/variant/default/NullabilityCheckbox.svelte` | 56 | 5 | 0 |
| `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/variant/default/PickerIndicator.svelte` | 34 | 4 | 0 |
| `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/variant/default/TextInput.svelte` | 212 | 10 | 0 |
| `ICCPlus/src/lib/custom/svelte-awesome-color-picker/components/variant/default/Wrapper.svelte` | 61 | 7 | 1 |
| `ICCPlus/src/lib/custom/textfield/HelperLine.svelte` | 34 | 3 | 0 |
| `ICCPlus/src/lib/custom/textfield/Input.svelte` | 245 | 8 | 0 |
| `ICCPlus/src/lib/custom/textfield/Prefix.svelte` | 34 | 3 | 0 |
| `ICCPlus/src/lib/custom/textfield/Suffix.svelte` | 34 | 3 | 0 |
| `ICCPlus/src/lib/custom/textfield/Textarea.svelte` | 123 | 7 | 0 |
| `ICCPlus/src/lib/custom/textfield/Textfield.svelte` | 818 | 15 | 0 |
| `ICCPlus/src/lib/custom/textfield/character-counter/CharacterCounter.svelte` | 81 | 5 | 0 |
| `ICCPlus/src/lib/custom/textfield/helper-text/HelperText.svelte` | 154 | 7 | 0 |
| `ICCPlus/src/lib/custom/textfield/icon/Icon.svelte` | 159 | 8 | 0 |
| `ICCPlus/src/lib/custom/tooltip/Tooltip.svelte` | 48 | 6 | 0 |
| `ICCPlus/src/lib/custom/tooltip/Wrapper.svelte` | 10 | 2 | 0 |
| `ICCPlus/src/lib/information/InfoMain.svelte` | 1955 | 59 | 0 |
| `ICCPlus/src/lib/information/InfoPanel.svelte` | 17 | 2 | 0 |
| `ICCPlus/src/lib/shared/AppBuildForm.svelte` | 181 | 17 | 6 |
| `ICCPlus/src/lib/shared/AppPointBar.svelte` | 79 | 34 | 0 |
| `ICCPlus/src/lib/shared/ViewAddon.svelte` | 749 | 256 | 0 |
| `ICCPlus/src/lib/shared/ViewMultiChoice.svelte` | 149 | 34 | 0 |
| `ICCPlus/src/lib/shared/ViewObject.svelte` | 746 | 238 | 0 |
| `ICCPlus/src/lib/shared/ViewRequired.svelte` | 54 | 13 | 0 |
| `ICCPlus/src/lib/shared/ViewRow.svelte` | 393 | 134 | 0 |
| `ICCPlus/src/lib/shared/ViewScore.svelte` | 296 | 85 | 0 |
| `ICCPlus/src/lib/shared/ViewSelectDialog.svelte` | 41 | 4 | 4 |
| `ICCPlus/src/lib/store/CustomAutocomplete.svelte` | 54 | 4 | 0 |
| `ICCPlus/src/lib/store/CustomChipInput.svelte` | 51 | 6 | 1 |
| `ICCPlus/src/lib/store/ImageUpload.svelte` | 454 | 18 | 14 |
| `ICCPlus/src/lib/store/PictureInput.svelte` | 567 | 14 | 0 |
| `ICCPlus/src/lib/store/Tiptap.svelte` | 702 | 14 | 17 |
| `ICCPlus/src/lib/viewer/AppGlobalSettings.svelte` | 296 | 38 | 7 |
| `ICCPlus/src/lib/viewer/AppObject.svelte` | 55 | 21 | 0 |
| `ICCPlus/src/lib/viewer/AppRow.svelte` | 180 | 43 | 0 |
| `ICCPlus/src/lib/viewer/AppSaveLoad.svelte` | 225 | 22 | 3 |
| `ICCPlus/src/lib/viewer/AppSearchForm.svelte` | 124 | 18 | 2 |
| `ICCPlus/src/lib/viewer/DlgBackpack.svelte` | 79 | 25 | 2 |
| `ICCPlus/src/lib/viewer/DlgCommon.svelte` | 68 | 11 | 3 |
| `ICCPlus/src/lib/viewer/ViewerMain.svelte` | 461 | 74 | 7 |
| `ICCPlus_Viewer/src/App.svelte` | 272 | 13 | 0 |
| `ICCPlus_Viewer/src/lib/custom/autocomplete/Autocomplete.svelte` | 790 | 24 | 0 |
| `ICCPlus_Viewer/src/lib/custom/select/Option.svelte` | 67 | 4 | 0 |
| `ICCPlus_Viewer/src/lib/custom/select/Select.svelte` | 836 | 21 | 0 |
| `ICCPlus_Viewer/src/lib/custom/select/helper-text/HelperText.svelte` | 154 | 7 | 0 |
| `ICCPlus_Viewer/src/lib/custom/select/icon/Icon.svelte` | 136 | 7 | 0 |
| `ICCPlus_Viewer/src/lib/custom/textfield/HelperLine.svelte` | 34 | 3 | 0 |
| `ICCPlus_Viewer/src/lib/custom/textfield/Input.svelte` | 245 | 8 | 0 |
| `ICCPlus_Viewer/src/lib/custom/textfield/Prefix.svelte` | 34 | 3 | 0 |
| `ICCPlus_Viewer/src/lib/custom/textfield/Suffix.svelte` | 34 | 3 | 0 |
| `ICCPlus_Viewer/src/lib/custom/textfield/Textarea.svelte` | 123 | 7 | 0 |
| `ICCPlus_Viewer/src/lib/custom/textfield/Textfield.svelte` | 818 | 15 | 0 |
| `ICCPlus_Viewer/src/lib/custom/textfield/character-counter/CharacterCounter.svelte` | 81 | 5 | 0 |
| `ICCPlus_Viewer/src/lib/custom/textfield/helper-text/HelperText.svelte` | 154 | 7 | 0 |
| `ICCPlus_Viewer/src/lib/custom/textfield/icon/Icon.svelte` | 159 | 8 | 0 |
| `ICCPlus_Viewer/src/lib/custom/tooltip/Tooltip.svelte` | 48 | 6 | 0 |
| `ICCPlus_Viewer/src/lib/custom/tooltip/Wrapper.svelte` | 10 | 2 | 0 |
| `ICCPlus_Viewer/src/lib/shared/AppBuildForm.svelte` | 181 | 17 | 6 |
| `ICCPlus_Viewer/src/lib/shared/AppPointBar.svelte` | 79 | 34 | 0 |
| `ICCPlus_Viewer/src/lib/shared/ViewAddon.svelte` | 749 | 256 | 0 |
| `ICCPlus_Viewer/src/lib/shared/ViewMultiChoice.svelte` | 149 | 34 | 0 |
| `ICCPlus_Viewer/src/lib/shared/ViewObject.svelte` | 746 | 238 | 0 |
| `ICCPlus_Viewer/src/lib/shared/ViewRequired.svelte` | 54 | 13 | 0 |
| `ICCPlus_Viewer/src/lib/shared/ViewRow.svelte` | 393 | 134 | 0 |
| `ICCPlus_Viewer/src/lib/shared/ViewScore.svelte` | 296 | 85 | 0 |
| `ICCPlus_Viewer/src/lib/shared/ViewSelectDialog.svelte` | 41 | 4 | 4 |
| `ICCPlus_Viewer/src/lib/store/ImageUpload.svelte` | 454 | 18 | 14 |
| `ICCPlus_Viewer/src/lib/store/PictureInput.svelte` | 567 | 14 | 0 |
| `ICCPlus_Viewer/src/lib/viewer/AppGlobalSettings.svelte` | 316 | 38 | 7 |
| `ICCPlus_Viewer/src/lib/viewer/AppObject.svelte` | 55 | 21 | 0 |
| `ICCPlus_Viewer/src/lib/viewer/AppRow.svelte` | 180 | 43 | 0 |
| `ICCPlus_Viewer/src/lib/viewer/AppSaveLoad.svelte` | 225 | 22 | 3 |
| `ICCPlus_Viewer/src/lib/viewer/AppSearchForm.svelte` | 124 | 18 | 2 |
| `ICCPlus_Viewer/src/lib/viewer/DlgBackpack.svelte` | 79 | 25 | 2 |
| `ICCPlus_Viewer/src/lib/viewer/DlgCommon.svelte` | 68 | 11 | 3 |
| `ICCPlus_Viewer/src/lib/viewer/ViewerMain.svelte` | 430 | 74 | 5 |
