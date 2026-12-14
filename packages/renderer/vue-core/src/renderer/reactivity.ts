import type { Reactivity } from '@cdlab996/lowcode-renderer-core'
import { computed, nextTick, reactive, shallowReactive, watch } from 'vue'
import { getAdapter } from '../adapter'

/**
 * The reactivity of the running Vue version, for renderer-core: the state
 * of a root is Vue state, so Vue tracks what each render reads.
 */
export function vueReactivity(): Reactivity {
  const adapter = getAdapter()
  return {
    reactive: (target) => reactive(target) as typeof target,
    shallowReactive: (target) => shallowReactive(target) as typeof target,
    set: (target, key, value) => adapter.set(target, key, value),
    nextTick: (callback) => {
      nextTick(callback)
    },
    computed: (getter) => computed(getter),
    watch: (source, callback, options) => {
      const stop = watch(source, callback as never, options)
      return () => stop()
    },
  }
}
