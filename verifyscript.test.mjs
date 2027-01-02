// Run with node --test verifyscript.test.mjs. Load the pure helpers by
// themselves because their modules depend on React's build-time aliases.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {parse} from 'hermes-parser';
import {transformFromAstSync} from '@babel/core';
import {findCounterexample} from '@verifyscript/core';

async function helper(file, name) {
  const source = readFileSync('packages/' + file + '.js', 'utf8');
  const ast = parse(source, {babel: true, flow: 'all'});
  const declaration = ast.program.body
    .map(node => node.declaration || node)
    .find(node => node.type === 'FunctionDeclaration' && node.id.name === name);
  assert.ok(declaration, name);
  ast.program.body = [declaration];
  const {code} = transformFromAstSync(ast, source, {
    babelrc: false,
    configFile: false,
    plugins: ['@babel/plugin-transform-flow-strip-types'],
  });
  return (
    await import(
      'data:text/javascript,' +
        encodeURIComponent(code + '\nexport default ' + name)
    )
  ).default;
}

test('printable keys and Enter', async () => {
  const getCode = await helper(
    'react-dom-bindings/src/events/getEventCharCode',
    'getEventCharCode'
  );
  assert.equal(
    findCounterexample(
      int => ({charCode: int(0, 255), keyCode: int(0, 255)}),
      event => {
        const result = getCode(event);
        return (
          (result === 0 || result === 13 || result >= 32) &&
          (event.charCode < 32 || result === event.charCode) &&
          (event.charCode !== 10 || result === 13) &&
          (event.charCode !== 13 || result === 13) &&
          (event.charCode !== 0 || event.keyCode !== 13 || result === 13)
        );
      },
      {numRuns: 5000}
    ),
    undefined
  );
});

for (const file of [
  'react-dom/src/shared/ReactDOMFloat',
  'react-dom-bindings/src/shared/ReactDOMResourceValidation',
]) {
  for (const kind of ['Object', 'Enum']) {
    test(file + ' ' + kind + ' warnings', async () => {
      const describe = await helper(
        file,
        'getValueDescriptorExpecting' + kind + 'ForWarning'
      );
      assert.equal(
        findCounterexample(
          int => ({
            thing: [null, undefined, '', String.fromCharCode(int(0, 65535))][
              int(0, 3)
            ],
          }),
          ({thing}) => {
            const result = describe(thing);
            return (
              (thing !== null || result === '`null`') &&
              (thing !== undefined || result === '`undefined`') &&
              (thing !== '' || result === 'an empty string') &&
              result.length > 0
            );
          },
          {numRuns: 5000}
        ),
        undefined
      );
    });
  }
}

const flight = 'react-server/src/ReactFlightServer';

for (const [name, tag] of [
  ['serializeByValueID', '$'],
  ['serializeLazyID', '$L'],
  ['serializePromiseID', '$@'],
  ['serializeWeakPromiseID', '$w'],
  ['serializeServerReferenceID', '$h'],
  ['serializeServerObjectReferenceID', '$H'],
]) {
  test(name + ' preserves the Flight ID after the tag', async () => {
    const encode = await helper(flight, name);
    const decode = await helper(flight, 'fromHex');
    assert.equal(
      findCounterexample(
        int => [0, 16, int(0, 0xffffff)][int(0, 2)],
        id => {
          const result = encode(id);
          return (
            result.startsWith(tag) &&
            result.length > tag.length &&
            (id !== 0 || result === tag + '0') &&
            (id !== 16 || result === tag + '10') &&
            decode(result.slice(tag.length)) === id
          );
        },
        {numRuns: 5000}
      ),
      undefined
    );
  });
}

test('Flight parses row IDs in hex regardless of letter case', async () => {
  const decode = await helper(flight, 'fromHex');
  assert.equal(
    findCounterexample(
      int => [16, 255, int(0, 0xffffff)][int(0, 2)],
      id => {
        const input = id.toString(16);
        return decode(input) === id && decode(input.toUpperCase()) === id;
      },
      {numRuns: 5000}
    ),
    undefined
  );
});
