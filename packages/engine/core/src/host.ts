import { Disposables } from '@cdlab996/lowcode-shared'

/** The engines on the page, the last used one first */
const hosts: Host[] = []

/** The element an engine is in, and whether the engine is the one in use. */
export class Host {
  private element?: HTMLElement

  private readonly listeners = new Map<
    (event: MouseEvent) => void,
    'contextmenu'
  >()

  private readonly disposables = new Disposables()

  /**
   * Whether the engine is the last one the user clicked or focused something
   * in. What the page has once, like the keyboard, belongs to it.
   */
  get active(): boolean {
    return hosts.length === 0 || hosts[0] === this
  }

  mount(element: HTMLElement): void {
    this.element = element
    hosts.push(this)
    this.disposables.add(() => hosts.splice(hosts.indexOf(this), 1))
    this.disposables.add(this.watch(element))
    for (const [listener, type] of this.listeners)
      element.addEventListener(type, listener)
  }

  /** Takes a use of `target`, the document of a canvas, for a use of the engine. */
  watch(target: HTMLElement | Document): () => void {
    const use = () => {
      if (this.active) return
      hosts.splice(hosts.indexOf(this), 1)
      hosts.unshift(this)
    }
    target.addEventListener('mousedown', use, true)
    target.addEventListener('focusin', use, true)
    return () => {
      target.removeEventListener('mousedown', use, true)
      target.removeEventListener('focusin', use, true)
    }
  }

  /** Listens on the element, once the engine is in it. */
  on(type: 'contextmenu', listener: (event: MouseEvent) => void): () => void {
    this.listeners.set(listener, type)
    this.element?.addEventListener(type, listener)
    return () => {
      this.listeners.delete(listener)
      this.element?.removeEventListener(type, listener)
    }
  }

  dispose(): void {
    this.disposables.dispose()
  }
}
