/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow
 */

/*:: export opaque type CrossOriginString: string = string; */

/**
 * @param {string | null | undefined} input
 * @returns {string | undefined}
 * @ensures implies(typeof input === 'string', result === '' || result === 'use-credentials')
 * @ensures (result === undefined) === (typeof input !== 'string')
 * @ensures (result === 'use-credentials') === (input === 'use-credentials')
 */
export function getCrossOriginString(input /*: ?string */) /*: ?CrossOriginString */ {
  if (typeof input === 'string') {
    return input === 'use-credentials' ? input : '';
  }
  return undefined;
}

/**
 * @param {string | null | undefined} as
 * @param {string | null | undefined} input
 * @returns {string | undefined}
 * @ensures implies(as === 'font', result === '')
 * @ensures implies(as !== 'font' && typeof input !== 'string', result === undefined)
 * @ensures implies(result === 'use-credentials', input === 'use-credentials' && as !== 'font')
 */
export function getCrossOriginStringAs(
  as /*: ?string */,
  input /*: ?string */,
) /*: ?CrossOriginString */ {
  if (as === 'font') {
    return '';
  }
  if (typeof input === 'string') {
    return input === 'use-credentials' ? input : '';
  }
  return undefined;
}
