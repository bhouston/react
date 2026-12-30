# VerifyScript study of React

This branch adds contracts for a [VerifyScript case study](https://github.com/bhouston/verifyscript/tree/main/studies/expansion). Run all checks from the project root with Node 22.13 or later:

```sh
node verifyscript.mjs
```

The script runs two checks. Expect 176 verified functions for the JavaScript files, 117 for the TypeScript files and the ESLint plugin, and no diagnostics. To check one JavaScript file:

```sh
npx verifyscript@0.0.22 check --isolated packages/react-reconciler/src/ReactFiberLane.js
```

The checks cover lanes and event priorities, the scheduler's order of tasks, tree identifiers, escaping of HTML, headers and the Flight protocol, attribute names, the rules for nested tags, hydration text, the choice of events, the messages of the ESLint rules, small helpers of the servers, and the type predicates, results, sets and printers of the compiler.

VerifyScript does not read Flow syntax. In each checked file, the Flow types are in Flow's comment form, `/*: T */`, so Flow still checks them. The script removes the types of the TypeScript files, writes the results to `verifyscript-*.js` in the project root, and checks those files.
