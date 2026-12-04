// The protocol value shapes the helpers read. Structural subsets of the
// `@cdlab996/lowcode-types` schema types, kept here so that the package has
// no dependency.

/** Variables available to expressions in addition to the component scope. */
export interface BlockScope {
  [key: string]: unknown
}

/** An expression evaluated with `this` bound to the scope. */
export interface JSExpression {
  type: 'JSExpression'
  value: string
  mock?: unknown
  compiled?: string
}

/** A function source; `{ type: 'JSExpression', extType: 'function' }` is one too. */
export interface JSFunction {
  type: 'JSFunction'
  value: string
  compiled?: string
  mock?: unknown
  [key: string]: unknown
}

/** Slot content, with the names of its scoped slot arguments. */
export interface JSSlot {
  type: 'JSSlot'
  value?: unknown
  params?: string[]
  title?: string
  id?: string
  name?: string
}

/** A message of the schema's i18n resources. */
export interface I18nData {
  type: 'i18n'
  key?: string
  [key: string]: unknown
}

/** A node of the component tree. */
export interface NodeSchema {
  id?: string
  componentName: string
  props?: Record<string, unknown>
  children?: unknown
  condition?: unknown
  loop?: unknown
  loopArgs?: [string, string]
}
