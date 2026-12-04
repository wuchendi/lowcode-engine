export function isFunction(val: unknown): val is (...args: any[]) => any {
  return typeof val === 'function'
}

export function isString(val: unknown): val is string {
  return typeof val === 'string'
}
