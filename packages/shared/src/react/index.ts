import { ReactiveEffect } from '@vue/reactivity'
import type { ComponentClass, FunctionComponent } from 'react'
import { Component, memo, useEffect, useReducer, useRef } from 'react'
import { queueJob } from '../scheduler'

const EFFECT = Symbol('effect')
const OBSERVED = Symbol('observed')

type Instance = Component & { [EFFECT]?: RenderEffect }

/**
 * Tracks one component's render; a change of what it read queues
 * `update` once per microtask.
 */
class RenderEffect {
  private render: () => any = () => null
  private readonly effect: ReactiveEffect

  constructor(update: () => void) {
    this.effect = new ReactiveEffect(() => this.render())
    this.effect.scheduler = () => queueJob(update)
  }

  track<T>(render: () => T): T {
    this.render = render
    return this.effect.run()
  }

  stop() {
    this.effect.stop()
  }
}

function shallowEqual(a: any, b: any): boolean {
  if (Object.is(a, b)) return true
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false
  const keys = Object.keys(a)
  if (keys.length !== Object.keys(b).length) return false
  return keys.every(
    (k) => Object.prototype.hasOwnProperty.call(b, k) && Object.is(a[k], b[k]),
  )
}

function isClassComponent(c: any): c is ComponentClass {
  return typeof c === 'function' && !!c.prototype?.isReactComponent
}

/**
 * A class is changed in place: its render is tracked, and it re-renders
 * when a reactive value read there changes. Without its own
 * `shouldComponentUpdate`, it re-renders on shallowly changed props or
 * state only.
 */
function observeClass<C extends ComponentClass<any, any>>(component: C): C {
  const proto = component.prototype as Instance & Record<PropertyKey, any>
  if (Object.prototype.hasOwnProperty.call(proto, OBSERVED)) return component
  proto[OBSERVED] = true

  const render = proto.render
  proto.render = function (this: Instance) {
    this[EFFECT] ??= new RenderEffect(() =>
      Component.prototype.forceUpdate.call(this),
    )
    return this[EFFECT].track(() => render.call(this))
  }

  const didMount = proto.componentDidMount
  proto.componentDidMount = function (this: Instance) {
    // Mounted again after an unmount (StrictMode): track again
    if (!this[EFFECT]) Component.prototype.forceUpdate.call(this)
    didMount?.call(this)
  }

  const willUnmount = proto.componentWillUnmount
  proto.componentWillUnmount = function (this: Instance) {
    this[EFFECT]?.stop()
    this[EFFECT] = undefined
    willUnmount?.call(this)
  }

  if (!proto.shouldComponentUpdate && !proto.isPureReactComponent) {
    proto.shouldComponentUpdate = function (
      this: Instance,
      props: unknown,
      state: unknown,
    ) {
      return (
        !shallowEqual(this.props, props) || !shallowEqual(this.state, state)
      )
    }
  }
  return component
}

function observeFunction<P extends object>(
  component: FunctionComponent<P>,
): FunctionComponent<P> {
  const Observed = (props: P) => {
    const [, update] = useReducer((n: number) => n + 1, 0)
    const effect = useRef<RenderEffect | null>(null)
    effect.current ??= new RenderEffect(update)
    useEffect(() => {
      // Mounted again after an unmount (StrictMode): track again
      if (!effect.current) {
        effect.current = new RenderEffect(update)
        update()
      }
      return () => {
        effect.current?.stop()
        effect.current = null
      }
    }, [])
    return effect.current.track(() => component(props))
  }
  Observed.displayName = component.displayName || component.name
  return memo(Observed) as unknown as FunctionComponent<P>
}

/**
 * Re-renders a component when a reactive value read during its render
 * changes; the re-render is queued, so a burst of changes renders once.
 * A class is changed in place and returned; a function component is
 * wrapped in a memoized one.
 */
export function observer<C extends ComponentClass<any, any>>(component: C): C
export function observer<P extends object>(
  component: FunctionComponent<P>,
): FunctionComponent<P>
export function observer(component: any): any {
  return isClassComponent(component)
    ? observeClass(component)
    : observeFunction(component)
}
