import { nextTick } from '@cdlab996/lowcode-shared'
import { reactive, shallowReactive } from '@vue/reactivity'

/**
 * The reactive primitives of the framework a renderer runs on. The runtime
 * creates its state with them, so the framework tracks what each component
 * reads: React through `@vue/reactivity`, Vue 3 and Vue 2.7 through their
 * own.
 */
export interface Reactivity {
  reactive<T extends object>(target: T): T
  shallowReactive<T extends object>(target: T): T
  /** Sets a key so that readers notice, a new key too (Vue 2). */
  set(target: object, key: string, value: unknown): void
  /** Runs `callback` once the renders queued by a change are done. */
  nextTick(callback: () => void): void
}

/** `@vue/reactivity` with the scheduler of `@cdlab996/lowcode-shared`. */
export const vueReactivity: Reactivity = {
  reactive: (target) => reactive(target) as typeof target,
  shallowReactive,
  set: (target, key, value) => {
    ;(target as Record<string, unknown>)[key] = value
  },
  nextTick: (callback) => {
    nextTick().then(callback)
  },
}
