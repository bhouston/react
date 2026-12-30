/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow
 */

import type {Lane, Lanes} from './ReactFiberLane';

import {
  NoLane,
  getHighestPriorityLane,
  includesNonIdleWork,
} from './ReactFiberLane';

/*:: export opaque type EventPriority = Lane; */

export const NoEventPriority: EventPriority = NoLane;
export const DiscreteEventPriority /*: EventPriority */ = 2; // SyncLane
export const ContinuousEventPriority /*: EventPriority */ = 8; // InputContinuousLane
export const DefaultEventPriority /*: EventPriority */ = 32; // DefaultLane
export const IdleEventPriority /*: EventPriority */ = 268435456; // IdleLane

/**
 * @param {int} a
 * @param {int} b
 * @returns {int}
 * @requires a >= 0 && b > 0
 * @ensures result === a || result === b
 * @ensures result !== 0
 * @ensures implies(a !== 0, result <= a && result <= b)
 */
export function higherEventPriority(
  a /*: EventPriority */,
  b /*: EventPriority */,
) /*: EventPriority */ {
  return a !== 0 && a < b ? a : b;
}

/**
 * @param {int} a
 * @param {int} b
 * @returns {int}
 * @requires a >= 0 && b > 0
 * @ensures result === a || result === b
 * @ensures implies(a !== 0, result >= a && result >= b)
 */
export function lowerEventPriority(
  a /*: EventPriority */,
  b /*: EventPriority */,
) /*: EventPriority */ {
  return a === 0 || a > b ? a : b;
}

/**
 * @param {int} a
 * @param {int} b
 * @returns {boolean}
 * @requires a >= 0 && b >= 0
 * @ensures implies(result, a !== b && a !== 0)
 * @ensures implies(a !== 0 && b !== 0 && !result, b <= a)
 */
export function isHigherEventPriority(
  a /*: EventPriority */,
  b /*: EventPriority */,
) /*: boolean */ {
  return a !== 0 && a < b;
}

/**
 * @param {int} updatePriority
 * @returns {int}
 * @ensures result === updatePriority
 */
export function eventPriorityToLane(updatePriority /*: EventPriority */) /*: Lane */ {
  return updatePriority;
}

/**
 * @param {int} lanes
 * @returns {int}
 * @requires 0 <= lanes && lanes <= 2147483647
 * @ensures result === 2 || result === 8 || result === 32 || result === 268435456
 * @ensures implies(lanes === 2, result === 2)
 */
export function lanesToEventPriority(lanes /*: Lanes */) /*: EventPriority */ {
  const lane = getHighestPriorityLane(lanes);
  if (!isHigherEventPriority(DiscreteEventPriority, lane)) {
    return DiscreteEventPriority;
  }
  if (!isHigherEventPriority(ContinuousEventPriority, lane)) {
    return ContinuousEventPriority;
  }
  if (includesNonIdleWork(lane)) {
    return DefaultEventPriority;
  }
  return IdleEventPriority;
}
