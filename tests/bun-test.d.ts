// Bun runs the tests; this only lets `tsc` read them without installing
// Bun's types, which the published package does not need. It covers the
// parts the tests use. olwibaUI-Pro carries the same shim.
declare module 'bun:test' {
  type Body = () => void | Promise<void>;

  interface Test {
    (name: string, body: Body, timeout?: number): void;
    each<Row extends readonly unknown[]>(
      rows: readonly Row[],
    ): (name: string, body: (...row: [...Row]) => void | Promise<void>) => void;
    skip: Test;
    only: Test;
  }

  export const test: Test;
  export const it: Test;
  export function describe(name: string, body: () => void): void;
  // Matchers are many and loosely typed in practice; the tests own their checks.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export function expect(actual: unknown): any;
}
