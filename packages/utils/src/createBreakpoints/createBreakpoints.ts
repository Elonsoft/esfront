export type BreakpointValues = Record<string, number>;

export interface Breakpoints<Values extends BreakpointValues> {
  readonly values: Readonly<Values>;
  /** Builds an inclusive minimum-width query. */
  up: (name: keyof Values) => string;
  /** Builds an exclusive maximum-width query. */
  down: (name: keyof Values) => string;
  /** Builds a query from the lower breakpoint inclusive to the upper breakpoint exclusive. */
  between: (lower: keyof Values, upper: keyof Values) => string;
  /** Builds a query matching only the named breakpoint until the next one. */
  only: (name: keyof Values) => string;
}

/**
 * Creates a framework-agnostic helper that builds media query strings from named pixel breakpoints.
 * @param values Breakpoint names mapped to unitless pixel widths.
 * @returns The breakpoint helper with the normalized `values` map and query builders.
 */
export const createBreakpoints = <Values extends BreakpointValues>(values: Values): Breakpoints<Values> => {
  const normalized = Object.freeze({ ...values });
  const names = Object.keys(normalized) as Array<keyof Values>;

  const resolve = (name: keyof Values): number => {
    if (!Object.hasOwn(normalized, name)) {
      throw new Error(`Breakpoint "${String(name)}" is not defined.`);
    }

    return normalized[name];
  };

  const sortedNames = [...names].sort((a, b) => resolve(a) - resolve(b));

  const up = (name: keyof Values) => `(width >= ${resolve(name)}px)`;

  const down = (name: keyof Values) => `(width < ${resolve(name)}px)`;

  const between = (lower: keyof Values, upper: keyof Values) => `(${resolve(lower)}px <= width < ${resolve(upper)}px)`;

  const only = (name: keyof Values) => {
    const value = resolve(name);
    const next = sortedNames.find((key) => resolve(key) > value);

    if (next === undefined) {
      return up(name);
    }

    return value === 0 ? down(next) : between(name, next);
  };

  return {
    values: normalized,
    up,
    down,
    between,
    only,
  };
};
