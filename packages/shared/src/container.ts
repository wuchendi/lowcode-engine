import { Disposables } from './disposables'

declare const type: unique symbol

/** Names a service of type `T` in a container. */
export interface Token<T> {
  readonly name: string
  readonly [type]?: T
}

export function createToken<T>(name: string): Token<T> {
  return { name }
}

/**
 * Creates services on their first use and keeps them.
 *
 * Disposing the container calls the `dispose()` of the services that have
 * one, each before the services it got when it was created.
 */
export class Container {
  private factories = new Map<Token<any>, (container: Container) => any>()

  private services = new Map<Token<any>, any>()

  /** Tokens of the services being created, outermost first */
  private creating: Token<any>[] = []

  private disposables = new Disposables()

  provide<T>(token: Token<T>, factory: (container: Container) => T): void {
    if (this.factories.has(token))
      throw new Error(`Service "${token.name}" is already provided`)
    this.factories.set(token, factory)
  }

  get<T>(token: Token<T>): T {
    if (this.services.has(token)) return this.services.get(token)
    const factory = this.factories.get(token)
    if (!factory) throw new Error(`Service "${token.name}" is not provided`)
    if (this.disposables.disposed)
      throw new Error(`Service "${token.name}" is disposed`)
    const start = this.creating.indexOf(token)
    if (start >= 0) {
      const cycle = [...this.creating.slice(start), token]
      throw new Error(
        `Circular services: ${cycle.map(({ name }) => name).join(' → ')}`,
      )
    }
    this.creating.push(token)
    try {
      const service = factory(this)
      this.services.set(token, service)
      if (typeof service?.dispose === 'function')
        this.disposables.add(() => service.dispose())
      return service
    } finally {
      this.creating.pop()
    }
  }

  dispose(): void {
    this.disposables.dispose()
  }
}
