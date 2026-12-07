type RegistryKey = string | symbol | (abstract new (...args: any[]) => unknown)

/**
 * Global registry of engine singletons (editor, designer, ...), keyed by
 * name or class.
 */
export class IocContext {
  private readonly components = new Map<RegistryKey, unknown>()

  has(key: RegistryKey): boolean {
    return this.components.has(key)
  }

  get<T = any>(key: RegistryKey): T {
    return this.components.get(key) as T
  }

  register(data: unknown, key: RegistryKey): void {
    if (this.components.has(key)) {
      throw new Error(`the key [${String(key)}] is already registered`)
    }
    this.components.set(key, data)
  }

  replace(key: RegistryKey, data: unknown): void {
    this.components.set(key, data)
  }
}

export const globalContext = new IocContext()
