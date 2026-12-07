import { cloneEnumerableProperty } from '@cdlab996/lowcode-utils'
import adapter from '../adapter'
import type { IBaseRendererInstance, IRendererProps } from '../types'

interface Options {
  baseRenderer: IBaseRendererInstance
  schema: any
}

function patchDidCatch(Comp: any, { baseRenderer }: Options) {
  if (Comp.patchedCatch) {
    return
  }
  Comp.patchedCatch = true
  const { PureComponent } = adapter.getRuntime()
  const originalGetDerivedStateFromError = Comp.getDerivedStateFromError
  Comp.getDerivedStateFromError = (error: Error) => ({
    ...originalGetDerivedStateFromError?.call(Comp, error),
    engineRenderError: true,
    error,
  })

  const { engine } = baseRenderer.context
  const originRender = Comp.prototype.render
  Comp.prototype.render = function () {
    if (this.state && this.state.engineRenderError) {
      this.state.engineRenderError = false
      return engine.createElement(engine.getFaultComponent(), {
        ...this.props,
        error: this.state.error,
        componentName: this.props._componentName,
      })
    }
    return originRender.call(this)
  }
  if (!(Comp.prototype instanceof PureComponent)) {
    const originShouldComponentUpdate = Comp.prototype.shouldComponentUpdate
    Comp.prototype.shouldComponentUpdate = function (
      nextProps: IRendererProps,
      nextState: any,
    ) {
      if (nextState && nextState.engineRenderError) {
        return true
      }
      return originShouldComponentUpdate
        ? originShouldComponentUpdate.call(this, nextProps, nextState)
        : true
    }
  }
}

const cache = new Map<string, { Comp: any; WrapperComponent: any }>()

export function compWrapper(Comp: any, options: Options) {
  const { createElement, Component, forwardRef } = adapter.getRuntime()
  if (Comp?.prototype?.isReactComponent) {
    patchDidCatch(Comp, options)
    return Comp
  }

  if (
    cache.has(options.schema.id) &&
    cache.get(options.schema.id)?.Comp === Comp
  ) {
    return cache.get(options.schema.id)?.WrapperComponent
  }

  class Wrapper extends Component {
    render() {
      return createElement(Comp, { ...this.props, ref: this.props.forwardRef })
    }
  }
  ;(Wrapper as any).displayName = Comp.displayName

  patchDidCatch(Wrapper, options)

  const WrapperComponent = cloneEnumerableProperty(
    forwardRef((props: any, ref: any) => {
      return createElement(Wrapper, { ...props, forwardRef: ref })
    }),
    Comp,
  )

  cache.set(options.schema.id, { WrapperComponent, Comp })

  return WrapperComponent
}
