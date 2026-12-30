'use strict';

/**
 * @param {boolean} cond
 * @returns {void}
 * @ensures cond
 */
function assert(cond) {
  if (!cond) {
    throw new Error('Assertion violated.');
  }
}

module.exports = assert;
