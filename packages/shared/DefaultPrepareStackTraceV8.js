/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow
 */

// This file replaces DefaultPrepareStackTrace in Edge/Node Server builds.

/**
 * @param {{name: string, message: string}} error
 * @param {Array<string>} structuredStackTrace
 * @returns {string}
 * @ensures result.startsWith((error.name || 'Error') + ': ' + error.message)
 * @ensures implies(structuredStackTrace.length === 0, result === (error.name || 'Error') + ': ' + error.message)
 */
function prepareStackTrace(
  error /*: Error */,
  structuredStackTrace /*: CallSite[] */,
) /*: string */ {
  const name = error.name || 'Error';
  const message = error.message || '';
  let stack = name + ': ' + message;
  /**
   * @invariant 0 <= i && i <= structuredStackTrace.length
   * @invariant stack.startsWith(name + ': ' + message)
   * @invariant implies(i === 0, stack === name + ': ' + message)
   */
  for (let i = 0; i < structuredStackTrace.length; i++) {
    stack += '\n    at ' + structuredStackTrace[i].toString();
  }
  return stack;
}

export default prepareStackTrace;
