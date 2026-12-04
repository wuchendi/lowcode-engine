import type { DataSourceRequestHandlers, InterpretDataSource } from '../../src'
import { createDataSourceManager, parseSchema } from '../../src'

export const fn = (value: string) => ({ type: 'JSFunction' as const, value })
export const expr = (value: string) => ({
  type: 'JSExpression' as const,
  value,
})

export interface TestScope {
  state: Record<string, unknown>
  setState(patch: Record<string, unknown>): void
  [key: string]: unknown
}

/**
 * A page-like scope (`this.state`, `this.setState`, extra methods) and a data
 * source manager whose expressions are evaluated against it.
 */
export function setup(
  dataSource: InterpretDataSource,
  requestHandlersMap?: DataSourceRequestHandlers | null,
  extra: Record<string, unknown> = {},
) {
  const scope: TestScope = {
    state: {},
    setState(patch) {
      scope.state = { ...scope.state, ...patch }
    },
    ...extra,
  }
  const context = {
    parse: (value: unknown) => parseSchema(value, scope as never),
    setState: (patch: Record<string, unknown>) => scope.setState(patch),
    requestHandlersMap,
    scope,
  }
  const manager = createDataSourceManager(dataSource, context)
  return { scope, context, manager, ...manager }
}
