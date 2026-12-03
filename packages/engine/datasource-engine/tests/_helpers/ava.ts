// The scene tests were written for ava: this maps the part of its API they
// use onto Vitest.
import { afterAll, beforeAll, expect, test as vitest } from 'vitest'

export interface ExecutionContext<Context = any> {
  context: Context
  is(actual: unknown, expected: unknown): void
  not(actual: unknown, expected: unknown): void
  deepEqual(actual: unknown, expected: unknown): void
  assert(actual: unknown): void
  regex(actual: string, pattern: RegExp): void
  snapshot(actual: unknown): void
}

export type Macro<Args extends unknown[], Context = any> = ((
  t: ExecutionContext<Context>,
  ...args: Args
) => unknown) & { title?: (providedTitle?: string) => string }

const context: any = {}

function executionContext(): ExecutionContext<any> {
  return {
    context,
    is: (actual, expected) => expect(actual).toBe(expected),
    not: (actual, expected) => expect(actual).not.toBe(expected),
    deepEqual: (actual, expected) => expect(actual).toEqual(expected),
    assert: (actual) => expect(actual).toBeTruthy(),
    regex: (actual, pattern) => expect(actual).toMatch(pattern),
    snapshot: (actual) => expect(actual).toMatchSnapshot(),
  }
}

function test(titleOrMacro: string | Macro<any[], any>, ...args: any[]): void {
  if (typeof titleOrMacro === 'string') {
    const [fn] = args
    vitest(titleOrMacro, () => fn(executionContext()))
    return
  }
  const title = titleOrMacro.title?.() || titleOrMacro.name || 'scene'
  vitest(title, () => titleOrMacro(executionContext(), ...args))
}

test.before = (fn: (t: ExecutionContext<any>) => unknown) =>
  beforeAll(() => fn(executionContext()))
test.after = (fn: (t: ExecutionContext<any>) => unknown) =>
  afterAll(() => fn(executionContext()))

export default test
