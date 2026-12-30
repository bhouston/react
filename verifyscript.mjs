// Checks the contracts with VerifyScript: node verifyscript.mjs [extra options]
// VerifyScript reads JavaScript in isolated mode, so the types of the TypeScript files are removed first.
// The files of the ESLint plugin are copied too, since it has its own tsconfig.json.
import {spawnSync} from 'node:child_process';
import {readFileSync, writeFileSync} from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';

const copied = [
  'compiler/packages/babel-plugin-react-compiler/src/Entrypoint/Imports.ts',
  'compiler/packages/babel-plugin-react-compiler/src/Entrypoint/Program.ts',
  'compiler/packages/babel-plugin-react-compiler/src/Entrypoint/Suppression.ts',
  'compiler/packages/babel-plugin-react-compiler/src/Flood/Types.ts',
  'compiler/packages/babel-plugin-react-compiler/src/HIR/AssertValidBlockNesting.ts',
  'compiler/packages/babel-plugin-react-compiler/src/HIR/BuildHIR.ts',
  'compiler/packages/babel-plugin-react-compiler/src/HIR/DebugPrintHIR.ts',
  'compiler/packages/babel-plugin-react-compiler/src/HIR/Dominator.ts',
  'compiler/packages/babel-plugin-react-compiler/src/HIR/Environment.ts',
  'compiler/packages/babel-plugin-react-compiler/src/HIR/IdentifierTypes.ts',
  'compiler/packages/babel-plugin-react-compiler/src/HIR/PrintHIR.ts',
  'compiler/packages/babel-plugin-react-compiler/src/HIR/Types.ts',
  'compiler/packages/babel-plugin-react-compiler/src/HIR/visitors.ts',
  'compiler/packages/babel-plugin-react-compiler/src/Inference/InferMutationAliasingEffects.ts',
  'compiler/packages/babel-plugin-react-compiler/src/Inference/InferReactivePlaces.ts',
  'compiler/packages/babel-plugin-react-compiler/src/Optimization/DeadCodeElimination.ts',
  'compiler/packages/babel-plugin-react-compiler/src/Optimization/PruneMaybeThrows.ts',
  'compiler/packages/babel-plugin-react-compiler/src/ReactiveScopes/BuildReactiveFunction.ts',
  'compiler/packages/babel-plugin-react-compiler/src/ReactiveScopes/CodegenReactiveFunction.ts',
  'compiler/packages/babel-plugin-react-compiler/src/ReactiveScopes/InferReactiveScopeVariables.ts',
  'compiler/packages/babel-plugin-react-compiler/src/ReactiveScopes/PrintReactiveFunction.ts',
  'compiler/packages/babel-plugin-react-compiler/src/TypeInference/InferTypes.ts',
  'compiler/packages/babel-plugin-react-compiler/src/Utils/DisjointSet.ts',
  'compiler/packages/babel-plugin-react-compiler/src/Utils/Keyword.ts',
  'compiler/packages/babel-plugin-react-compiler/src/Utils/Result.ts',
  'compiler/packages/babel-plugin-react-compiler/src/Utils/Stack.ts',
  'compiler/packages/babel-plugin-react-compiler/src/Utils/todo.ts',
  'compiler/packages/babel-plugin-react-compiler/src/Utils/utils.ts',
  'compiler/packages/babel-plugin-react-compiler/src/Validation/ValidateNoDerivedComputationsInEffects_exp.ts',
  'compiler/packages/babel-plugin-react-compiler/src/Validation/ValidateNoRefAccessInRender.ts',
  'compiler/packages/babel-plugin-react-compiler/src/Validation/ValidateSourceLocations.ts',
  'packages/eslint-plugin-react-hooks/src/rules/ExhaustiveDeps.ts',
  'packages/eslint-plugin-react-hooks/src/rules/RulesOfHooks.ts',
  'packages/eslint-plugin-react-hooks/src/shared/ReactCompiler.ts',
  'packages/eslint-plugin-react-hooks/src/code-path-analysis/assert.js',
  'packages/eslint-plugin-react-hooks/src/code-path-analysis/code-path-analyzer.js',
  'packages/eslint-plugin-react-hooks/src/code-path-analysis/code-path-segment.js',
  'packages/eslint-plugin-react-hooks/src/code-path-analysis/fork-context.js',
];
const javascript = [
  'packages/react-client/src/ReactFlightPerformanceTrack.js',
  'packages/react-dom-bindings/src/client/CSSPropertyOperations.js',
  'packages/react-dom-bindings/src/client/ReactDOMComponent.js',
  'packages/react-dom-bindings/src/client/ReactFiberConfigDOM.js',
  'packages/react-dom-bindings/src/client/ReactInputSelection.js',
  'packages/react-dom-bindings/src/client/ToStringValue.js',
  'packages/react-dom-bindings/src/client/estimateBandwidth.js',
  'packages/react-dom-bindings/src/client/inputValueTracking.js',
  'packages/react-dom-bindings/src/client/validateDOMNesting.js',
  'packages/react-dom-bindings/src/events/DOMPluginEventSystem.js',
  'packages/react-dom-bindings/src/events/ReactDOMEventReplaying.js',
  'packages/react-dom-bindings/src/events/SyntheticEvent.js',
  'packages/react-dom-bindings/src/events/getListener.js',
  'packages/react-dom-bindings/src/events/plugins/BeforeInputEventPlugin.js',
  'packages/react-dom-bindings/src/events/plugins/ChangeEventPlugin.js',
  'packages/react-dom-bindings/src/server/ReactDOMFlightServerHostDispatcher.js',
  'packages/react-dom-bindings/src/server/ReactDOMLegacyServerStreamConfig.js',
  'packages/react-dom-bindings/src/server/ReactFizzConfigDOM.js',
  'packages/react-dom-bindings/src/server/ReactFizzConfigDOMLegacy.js',
  'packages/react-dom-bindings/src/server/ReactFlightServerConfigDOM.js',
  'packages/react-dom-bindings/src/server/escapeTextForBrowser.js',
  'packages/react-dom-bindings/src/shared/ReactDOMResourceValidation.js',
  'packages/react-dom-bindings/src/shared/crossOriginStrings.js',
  'packages/react-dom-bindings/src/shared/getAttributeAlias.js',
  'packages/react-dom-bindings/src/shared/isCustomElement.js',
  'packages/react-dom-bindings/src/shared/isUnitlessNumber.js',
  'packages/react-reconciler/src/ReactEventPriorities.js',
  'packages/react-reconciler/src/ReactFiber.js',
  'packages/react-reconciler/src/ReactFiberApplyGesture.js',
  'packages/react-reconciler/src/ReactFiberCommitWork.js',
  'packages/react-reconciler/src/ReactFiberHooks.js',
  'packages/react-reconciler/src/ReactFiberHydrationDiffs.js',
  'packages/react-reconciler/src/ReactFiberLane.js',
  'packages/react-reconciler/src/ReactFiberShellHydration.js',
  'packages/react-reconciler/src/ReactFiberStack.js',
  'packages/react-reconciler/src/ReactFiberSuspenseContext.js',
  'packages/react-reconciler/src/ReactFiberThenable.js',
  'packages/react-reconciler/src/ReactFiberTreeContext.js',
  'packages/react-reconciler/src/ReactFiberTreeReflection.js',
  'packages/react-reconciler/src/getComponentNameFromFiber.js',
  'packages/react-refresh/src/ReactFreshRuntime.js',
  'packages/react-server/src/ReactFizzComponentStack.js',
  'packages/react-server/src/ReactFizzHooks.js',
  'packages/react-server/src/ReactFizzServer.js',
  'packages/react-server/src/ReactFizzThenable.js',
  'packages/react-server/src/ReactFizzTreeContext.js',
  'packages/react-server/src/ReactFlightReplyServer.js',
  'packages/react-server/src/ReactFlightServer.js',
  'packages/react-server/src/ReactServerStreamConfigBrowser.js',
  'packages/react-server/src/ReactServerStreamConfigBun.js',
  'packages/react-server/src/ReactServerStreamConfigEdge.js',
  'packages/react-server/src/ReactServerStreamConfigFB.js',
  'packages/react-server/src/ReactServerStreamConfigNode.js',
  'packages/scheduler/src/SchedulerMinHeap.js',
  'packages/shared/CheckStringCoercion.js',
  'packages/shared/DefaultPrepareStackTraceV8.js',
  'packages/shared/ReactSuspenseThrottle.js',
  'packages/shared/getComponentNameFromType.js',
  'packages/shared/normalizeConsoleFormat.js',
  'packages/shared/objectIs.js',
];

const stripped = copied.map(file => {
  const output = 'verifyscript-' + file.split('/').slice(-2).join('-').replace(/\.[jt]s$/, '.js');
  writeFileSync(output, stripTypeScriptTypes(readFileSync(file, 'utf8')));
  return output;
});
// The copies are checked alone. A check of a class that writes its fields reads all loaded files, and the
// JavaScript files import files with Flow syntax.
process.exitCode = 0;
for (const files of [javascript, stripped]) {
  const {status} = spawnSync(
    'npx',
    ['--yes', 'verifyscript@0.0.22', 'check', '--isolated', ...process.argv.slice(2), ...files],
    {stdio: 'inherit'}
  );
  process.exitCode ||= status ?? 1;
}
