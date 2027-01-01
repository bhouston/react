# VerifyScript study of React

This branch adds contracts for a [VerifyScript case study](https://github.com/bhouston/verifyscript/tree/main/studies/expansion). After installing dependencies, run both checks from the project root with Node 22.13 or later:

```sh
yarn verify
```

Expect 181 verified functions for the JavaScript files, 117 for the TypeScript files and the ESLint plugin, and no diagnostics.

The checks cover lanes and event priorities, the scheduler's order of tasks, tree identifiers, escaping of HTML, headers and the Flight protocol, attribute names, the rules for nested tags, hydration text, the choice of events, keyboard character codes, resource warning descriptions, the messages of the ESLint rules, small helpers of the servers, and the type predicates, results, sets and printers of the compiler.

VerifyScript does not read Flow syntax. In each checked file, the Flow types are in Flow's comment form, `/*: T */`, so Flow still checks them. The script removes the types of the TypeScript files, checks temporary JavaScript copies, and removes them when the check finishes.

Run `node --test verifyscript.test.mjs` to check the five keyboard and warning helpers with generated inputs. Each check uses 5,000 inputs. The tests load these pure functions separately to avoid importing the renderer.
