/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow
 */

// Takes a format string (first argument to console) and returns a normalized
// string that has the exact number of arguments as the args. That way it's safe
// to prepend or append to it.
/**
 * @param {string} formatString
 * @param {readonly unknown[]} args
 * @param {int} firstArg
 * @returns {string}
 * @requires firstArg >= 0
 * @ensures neverShorter: result.length >= formatString.length
 */
export default function normalizeConsoleFormat(
  formatString /*: string */,
  args /*: ReadonlyArray<mixed> */,
  firstArg /*: number */,
) /*: string */ {
  let j = firstArg;
  let normalizedString = '';
  let last = 0;
  /**
   * @invariant 0 <= last && last <= i && last <= formatString.length && firstArg <= j
   * @invariant normalizedString.length >= last
   * @decreases formatString.length - i
   */
  for (let i = 0; i < formatString.length - 1; i++) {
    if (formatString.charCodeAt(i) !== 37 /* "%" */) {
      continue;
    }
    i++;
    switch (formatString.charCodeAt(i)) {
      case 79 /* "O" */:
      case 99 /* "c" */:
      case 100 /* "d" */:
      case 102 /* "f" */:
      case 105 /* "i" */:
      case 111 /* "o" */:
      case 115 /* "s" */: {
        if (j < args.length) {
          // We have a matching argument.
          j++;
        } else {
          // We have more format specifiers than arguments.
          // So we need to escape this to print the literal.
          normalizedString += formatString.slice(last, i) + '%';
          last = i;
        }
      }
    }
  }
  normalizedString += formatString.slice(last, formatString.length);
  // Pad with extra format specifiers for the rest.
  /**
   * @invariant firstArg <= j
   * @invariant normalizedString.length >= formatString.length
   * @decreases args.length - j
   */
  while (j < args.length) {
    if (normalizedString !== '') {
      normalizedString += ' ';
    }
    // Not every environment has the same default.
    // This seems to be what Chrome DevTools defaults to.
    normalizedString += typeof args[j] === 'string' ? '%s' : '%o';
    j++;
  }
  return normalizedString;
}
