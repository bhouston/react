/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

// Tests on the inferred type of an identifier. HIR.ts exports them.

import type {Identifier} from './HIR';
import type {Type} from './Types';

/**
 * @param {{type: {kind: string, shapeId: string | null}}} id
 * @returns {boolean}
 * @ensures result === (id.type.kind === 'ObjectMethod')
 */
export function isObjectMethodType(id: Identifier): boolean {
  return id.type.kind == 'ObjectMethod';
}

/**
 * @param {{type: {kind: string, shapeId: string | null}}} id
 * @returns {boolean}
 * @ensures result === (id.type.kind === 'Object')
 */
export function isObjectType(id: Identifier): boolean {
  return id.type.kind === 'Object';
}

/**
 * @param {{type: {kind: string, shapeId: string | null}}} id
 * @returns {boolean}
 * @ensures result === (id.type.kind === 'Primitive')
 */
export function isPrimitiveType(id: Identifier): boolean {
  return id.type.kind === 'Primitive';
}

/**
 * @param {{type: {kind: string, shapeId: string | null}}} id
 * @returns {boolean}
 * @ensures result === (id.type.kind === 'Object' && id.type.shapeId === 'BuiltInObject')
 */
export function isPlainObjectType(id: Identifier): boolean {
  return id.type.kind === 'Object' && id.type.shapeId === 'BuiltInObject';
}

/**
 * @param {{type: {kind: string, shapeId: string | null}}} id
 * @returns {boolean}
 * @ensures result === (id.type.kind === 'Object' && id.type.shapeId === 'BuiltInArray')
 */
export function isArrayType(id: Identifier): boolean {
  return id.type.kind === 'Object' && id.type.shapeId === 'BuiltInArray';
}

/**
 * @param {{type: {kind: string, shapeId: string | null}}} id
 * @returns {boolean}
 * @ensures result === (id.type.kind === 'Object' && id.type.shapeId === 'BuiltInMap')
 */
export function isMapType(id: Identifier): boolean {
  return id.type.kind === 'Object' && id.type.shapeId === 'BuiltInMap';
}

/**
 * @param {{type: {kind: string, shapeId: string | null}}} id
 * @returns {boolean}
 * @ensures result === (id.type.kind === 'Object' && id.type.shapeId === 'BuiltInSet')
 */
export function isSetType(id: Identifier): boolean {
  return id.type.kind === 'Object' && id.type.shapeId === 'BuiltInSet';
}

/**
 * @param {{type: {kind: string, shapeId: string | null}}} id
 * @returns {boolean}
 * @ensures result === (id.type.kind === 'Object' && id.type.shapeId === 'BuiltInProps')
 */
export function isPropsType(id: Identifier): boolean {
  return id.type.kind === 'Object' && id.type.shapeId === 'BuiltInProps';
}

/**
 * @param {{type: {kind: string, shapeId: string | null}}} id
 * @returns {boolean}
 * @ensures result === (id.type.kind === 'Object' && id.type.shapeId === 'BuiltInRefValue')
 */
export function isRefValueType(id: Identifier): boolean {
  return id.type.kind === 'Object' && id.type.shapeId === 'BuiltInRefValue';
}

/**
 * @param {{type: {kind: string, shapeId: string | null}}} id
 * @returns {boolean}
 * @ensures result === (id.type.kind === 'Object' && id.type.shapeId === 'BuiltInUseRefId')
 */
export function isUseRefType(id: Identifier): boolean {
  return id.type.kind === 'Object' && id.type.shapeId === 'BuiltInUseRefId';
}

/**
 * @param {{type: {kind: string, shapeId: string | null}}} id
 * @returns {boolean}
 * @ensures result === (id.type.kind === 'Object' && id.type.shapeId === 'BuiltInUseState')
 */
export function isUseStateType(id: Identifier): boolean {
  return id.type.kind === 'Object' && id.type.shapeId === 'BuiltInUseState';
}

/**
 * @param {{kind: string, shapeId: string | null}} type
 * @returns {boolean}
 * @ensures result === (type.kind === 'Object' && type.shapeId === 'BuiltInJsx')
 */
export function isJsxType(type: Type): boolean {
  return type.kind === 'Object' && type.shapeId === 'BuiltInJsx';
}

/**
 * @param {{type: {kind: string, shapeId: string | null}}} id
 * @returns {boolean}
 * @ensures implies(id.type.kind !== 'Object', !result)
 * @ensures implies(id.type.kind === 'Object' && id.type.shapeId === 'BuiltInRefValue', result)
 */
export function isRefOrRefValue(id: Identifier): boolean {
  return isUseRefType(id) || isRefValueType(id);
}

/*
 * Returns true if the type is a Ref or a custom user type that acts like a ref when it
 * shouldn't. For now the only other case of this is Reanimated's shared values.
 */
/**
 * @param {{kind: string, shapeId: string | null}} type
 * @returns {boolean}
 * @ensures implies(type.kind !== 'Object' || type.shapeId === null, !result)
 * @ensures implies(type.kind === 'Object' && type.shapeId === 'BuiltInUseRefId', result)
 */
export function isRefOrRefLikeMutableType(type: Type): boolean {
  return (
    type.kind === 'Object' &&
    (type.shapeId === 'BuiltInUseRefId' ||
      type.shapeId == 'ReanimatedSharedValueId')
  );
}

/**
 * @param {{type: {kind: string, shapeId: string | null}}} id
 * @returns {boolean}
 * @ensures result === (id.type.kind === 'Function' && id.type.shapeId === 'BuiltInSetState')
 */
export function isSetStateType(id: Identifier): boolean {
  return id.type.kind === 'Function' && id.type.shapeId === 'BuiltInSetState';
}

/**
 * @param {{type: {kind: string, shapeId: string | null}}} id
 * @returns {boolean}
 * @ensures result === (id.type.kind === 'Object' && id.type.shapeId === 'BuiltInUseActionState')
 */
export function isUseActionStateType(id: Identifier): boolean {
  return (
    id.type.kind === 'Object' && id.type.shapeId === 'BuiltInUseActionState'
  );
}

/**
 * @param {{type: {kind: string, shapeId: string | null}}} id
 * @returns {boolean}
 * @ensures result === (id.type.kind === 'Function' && id.type.shapeId === 'BuiltInStartTransition')
 */
export function isStartTransitionType(id: Identifier): boolean {
  return (
    id.type.kind === 'Function' && id.type.shapeId === 'BuiltInStartTransition'
  );
}

/**
 * @param {{type: {kind: string, shapeId: string | null}}} id
 * @returns {boolean}
 * @ensures result === (id.type.kind === 'Object' && id.type.shapeId === 'BuiltInUseOptimistic')
 */
export function isUseOptimisticType(id: Identifier): boolean {
  return (
    id.type.kind === 'Object' && id.type.shapeId === 'BuiltInUseOptimistic'
  );
}

/**
 * @param {{type: {kind: string, shapeId: string | null}}} id
 * @returns {boolean}
 * @ensures result === (id.type.kind === 'Function' && id.type.shapeId === 'BuiltInSetOptimistic')
 */
export function isSetOptimisticType(id: Identifier): boolean {
  return (
    id.type.kind === 'Function' && id.type.shapeId === 'BuiltInSetOptimistic'
  );
}

/**
 * @param {{type: {kind: string, shapeId: string | null}}} id
 * @returns {boolean}
 * @ensures result === (id.type.kind === 'Function' && id.type.shapeId === 'BuiltInSetActionState')
 */
export function isSetActionStateType(id: Identifier): boolean {
  return (
    id.type.kind === 'Function' && id.type.shapeId === 'BuiltInSetActionState'
  );
}

/**
 * @param {{type: {kind: string, shapeId: string | null}}} id
 * @returns {boolean}
 * @ensures result === (id.type.kind === 'Function' && id.type.shapeId === 'BuiltInUseReducer')
 */
export function isUseReducerType(id: Identifier): boolean {
  return id.type.kind === 'Function' && id.type.shapeId === 'BuiltInUseReducer';
}

/**
 * @param {{type: {kind: string, shapeId: string | null}}} id
 * @returns {boolean}
 * @ensures result === (id.type.kind === 'Function' && id.type.shapeId === 'BuiltInDispatch')
 */
export function isDispatcherType(id: Identifier): boolean {
  return id.type.kind === 'Function' && id.type.shapeId === 'BuiltInDispatch';
}

/**
 * @param {{type: {kind: string, shapeId: string | null}}} id
 * @returns {boolean}
 * @ensures result === (id.type.kind === 'Function' && id.type.shapeId === 'BuiltInEffectEventFunction')
 */
export function isEffectEventFunctionType(id: Identifier): boolean {
  return (
    id.type.kind === 'Function' &&
    id.type.shapeId === 'BuiltInEffectEventFunction'
  );
}

/**
 * @param {{type: {kind: string, shapeId: string | null}}} id
 * @returns {boolean}
 * @ensures implies(id.type.shapeId === null, !result)
 * @ensures implies(id.type.kind === 'Object', result === (id.type.shapeId === 'BuiltInUseRefId'))
 * @ensures implies(id.type.kind === 'Function' && id.type.shapeId === 'BuiltInDispatch', result)
 */
export function isStableType(id: Identifier): boolean {
  return (
    isSetStateType(id) ||
    isSetActionStateType(id) ||
    isDispatcherType(id) ||
    isUseRefType(id) ||
    isStartTransitionType(id) ||
    isSetOptimisticType(id)
  );
}

/**
 * @param {{type: {kind: string, shapeId: string | null}}} id
 * @returns {boolean}
 * @ensures implies(result, id.type.kind === 'Object')
 * @requires id.type.shapeId !== 'BuiltInUseReducer'
 * @ensures implies(id.type.kind === 'Object' && id.type.shapeId === 'BuiltInUseState', result)
 */
export function isStableTypeContainer(id: Identifier): boolean {
  const type_ = id.type;
  if (type_.kind !== 'Object') {
    return false;
  }
  return (
    isUseStateType(id) || // setState
    isUseActionStateType(id) || // setActionState
    isUseReducerType(id) || // dispatcher
    isUseOptimisticType(id) || // setOptimistic
    type_.shapeId === 'BuiltInUseTransition' // startTransition
  );
}

/**
 * @param {{type: {kind: string, shapeId: string | null}}} id
 * @returns {boolean}
 * @ensures result === (id.type.kind === 'Function' && id.type.shapeId === 'BuiltInUseEffectHook')
 */
export function isUseEffectHookType(id: Identifier): boolean {
  return (
    id.type.kind === 'Function' && id.type.shapeId === 'BuiltInUseEffectHook'
  );
}
/**
 * @param {{type: {kind: string, shapeId: string | null}}} id
 * @returns {boolean}
 * @ensures result === (id.type.kind === 'Function' && id.type.shapeId === 'BuiltInUseLayoutEffectHook')
 */
export function isUseLayoutEffectHookType(id: Identifier): boolean {
  return (
    id.type.kind === 'Function' &&
    id.type.shapeId === 'BuiltInUseLayoutEffectHook'
  );
}
/**
 * @param {{type: {kind: string, shapeId: string | null}}} id
 * @returns {boolean}
 * @ensures result === (id.type.kind === 'Function' && id.type.shapeId === 'BuiltInUseInsertionEffectHook')
 */
export function isUseInsertionEffectHookType(id: Identifier): boolean {
  return (
    id.type.kind === 'Function' &&
    id.type.shapeId === 'BuiltInUseInsertionEffectHook'
  );
}
/**
 * @param {{type: {kind: string, shapeId: string | null}}} id
 * @returns {boolean}
 * @ensures result === (id.type.kind === 'Function' && id.type.shapeId === 'BuiltInUseEffectEvent')
 */
export function isUseEffectEventType(id: Identifier): boolean {
  return (
    id.type.kind === 'Function' && id.type.shapeId === 'BuiltInUseEffectEvent'
  );
}

/**
 * @param {{type: {kind: string, shapeId: string | null}}} id
 * @returns {boolean}
 * @ensures result === (id.type.kind === 'Function' && id.type.shapeId === 'BuiltInUseContextHook')
 */
export function isUseContextHookType(id: Identifier): boolean {
  return (
    id.type.kind === 'Function' && id.type.shapeId === 'BuiltInUseContextHook'
  );
}

/**
 * @param {{type: {kind: string, shapeId: string | null}}} id
 * @returns {boolean}
 * @ensures result === (id.type.kind === 'Function' && id.type.shapeId === 'BuiltInUseOperator')
 */
export function isUseOperator(id: Identifier): boolean {
  return (
    id.type.kind === 'Function' && id.type.shapeId === 'BuiltInUseOperator'
  );
}
