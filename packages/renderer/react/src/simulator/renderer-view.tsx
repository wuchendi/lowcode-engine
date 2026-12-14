import { observer } from '@cdlab996/lowcode-shared/react'
import type { ReactNode } from 'react'
import { Component, createElement, Fragment } from 'react'
import { Renderer } from '../runtime'
import type { DocumentInstance, SimulatorRendererContainer } from './renderer'
import { isRendererDetached } from './utils/misc'
import './renderer.css'

/** The canvas: the layout of the project around the current document. */
export default class SimulatorRendererView extends Component<{
  rendererContainer: SimulatorRendererContainer
}> {
  render() {
    const { rendererContainer } = this.props
    const instance = rendererContainer.currentDocumentInstance
    return (
      <Layout rendererContainer={rendererContainer}>
        {instance && (
          <DocumentView key={instance.id} documentInstance={instance} />
        )}
      </Layout>
    )
  }
}
observer(SimulatorRendererView)

class Layout extends Component<{
  children?: ReactNode
  rendererContainer: SimulatorRendererContainer
}> {
  render() {
    const { rendererContainer, children } = this.props
    const { layout } = rendererContainer
    if (layout) {
      const { Component, props, componentName } = layout
      if (Component) {
        return (
          <Component key="layout" props={props}>
            {children}
          </Component>
        )
      }
      if (componentName && rendererContainer.getComponent(componentName)) {
        return createElement(
          rendererContainer.getComponent(componentName),
          {
            ...props,
            rendererContainer,
            key: 'layout',
          },
          [children],
        )
      }
    }

    return <Fragment>{children}</Fragment>
  }
}
observer(Layout)

/**
 * A document of the project. The page's code (state, methods, lifecycles,
 * data sources, CSS, computed values, watchers) makes its scope: a change of it renders the page anew.
 */
class DocumentView extends Component<{ documentInstance: DocumentInstance }> {
  render() {
    const { documentInstance } = this.props
    const { container } = documentInstance
    if (!container.autoRender || isRendererDetached()) return null
    const schema = documentInstance.rootSchema
    if (!schema) return null
    const { state, methods, lifeCycles, dataSource, css, computed, watch } =
      schema as Record<string, unknown>
    const code = JSON.stringify([
      state,
      methods,
      lifeCycles,
      dataSource,
      css,
      computed,
      watch,
    ])
    return (
      <Renderer
        key={`${container.renderKey}:${code}`}
        schema={schema}
        components={container.components}
        app={documentInstance.app}
        design={documentInstance.design}
      />
    )
  }
}
observer(DocumentView)
