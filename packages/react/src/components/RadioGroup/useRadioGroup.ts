'use client';

/* eslint-disable @typescript-eslint/no-empty-object-type */

import * as React from 'react';

import RadioGroupContext, { RadioGroupContextValue } from './RadioGroup.context';

export interface RadioGroupState extends RadioGroupContextValue {}

/**
 * The hook that returns the state of the enclosing `RadioGroup`, or `undefined` when used outside of one.
 * @returns The enclosing group state (`name`, `onChange`, `value`), or `undefined` outside a `RadioGroup`.
 */
export function useRadioGroup(): RadioGroupState | undefined {
  return React.useContext(RadioGroupContext);
}
