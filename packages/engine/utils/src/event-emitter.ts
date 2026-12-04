type Listener = (...args: any[]) => any

export type EventMap = Record<PropertyKey, Listener>

interface Registration {
  fn: Listener
  once: boolean
}

/**
 * Minimal typed event emitter (on/once/off/emit with Node-like semantics).
 */
export class EventEmitter<Events extends EventMap = EventMap> {
  #events = new Map<keyof Events, Registration[]>()

  #maxListeners = 100

  #warned = new Set<keyof Events>()

  #add<E extends keyof Events>(
    event: E,
    fn: Events[E],
    once: boolean,
    prepend: boolean,
  ): () => void {
    const list = this.#events.get(event) ?? []
    const registration = { fn, once }
    this.#events.set(
      event,
      prepend ? [registration, ...list] : [...list, registration],
    )
    const count = list.length + 1
    if (
      this.#maxListeners > 0 &&
      count > this.#maxListeners &&
      !this.#warned.has(event)
    ) {
      this.#warned.add(event)
      // eslint-disable-next-line no-console
      console.warn(
        `Possible EventEmitter memory leak detected. ${count} ${String(event)} listeners added. Use setMaxListeners() to increase limit`,
      )
    }
    return () => this.off(event, fn)
  }

  on<E extends keyof Events>(event: E, listener: Events[E]): () => void {
    return this.#add(event, listener, false, false)
  }

  once<E extends keyof Events>(event: E, listener: Events[E]): () => void {
    return this.#add(event, listener, true, false)
  }

  prependListener<E extends keyof Events>(
    event: E,
    listener: Events[E],
  ): () => void {
    return this.#add(event, listener, false, true)
  }

  off<E extends keyof Events>(event: E, listener: Events[E]): void {
    const list = this.#events.get(event)
    if (!list) return
    let index = list.length - 1
    while (index >= 0 && list[index].fn !== listener) index--
    if (index < 0) return
    const next = list.filter((_, i) => i !== index)
    if (next.length > 0) {
      this.#events.set(event, next)
    } else {
      this.#events.delete(event)
    }
  }

  removeListener<E extends keyof Events>(event: E, listener: Events[E]): void {
    this.off(event, listener)
  }

  emit<E extends keyof Events>(
    event: E,
    ...args: Parameters<Events[E]>
  ): boolean {
    const list = this.#events.get(event)
    if (!list) return false
    for (const registration of list) {
      if (registration.once) this.off(event, registration.fn as Events[E])
      registration.fn.apply(this, args)
    }
    return true
  }

  removeAllListeners(event?: keyof Events): void {
    if (event === undefined) {
      this.#events.clear()
    } else {
      this.#events.delete(event)
    }
  }

  listenerCount(event: keyof Events): number {
    return this.#events.get(event)?.length ?? 0
  }

  /**
   * Threshold for the leak warning; 0 disables it.
   */
  setMaxListeners(n: number): void {
    this.#maxListeners = n
  }
}
