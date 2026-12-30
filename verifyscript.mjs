// Check the compiler and ESLint files separately so their proofs don't load Flow imports.
import {runCli} from 'verifyscript';
import {mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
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
const directory = mkdtempSync('verifyscript-');
try {
  const stripped = copied.map(file => {
    const name = file.split('/').slice(-2).join('-').replace(/\.[jt]s$/, '.js');
    const output = directory + '/' + name;
    writeFileSync(output, stripTypeScriptTypes(readFileSync(file, 'utf8')));
    return output;
  });
  await runCli(['check', ...stripped]);
} finally {
  rmSync(directory, {recursive: true, force: true});
}
