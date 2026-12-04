import type { MemoryHistory } from 'history'
import type { ComponentType, ReactInstance, ReactNode } from 'react'
import {
  Fragment,
  Component,
  createElement,
  useLayoutEffect,
  useState,
} from 'react'
import { Route, Router, Routes } from 'react-router'
import cn from 'classnames'
import type { Node } from '@cdlab996/lowcode-designer'
import LowCodeRenderer from '@cdlab996/lowcode-react-renderer'
import { observer } from 'mobx-react'
import { getClosestNode, isReactComponent } from '@cdlab996/lowcode-utils'
import { GlobalEvent } from '@cdlab996/lowcode-types'
import type { SimulatorRendererContainer, DocumentInstance } from './renderer'
import { host } from './host'
import { isRendererDetached } from './utils/misc'
import './renderer.css'
import { createIntl } from './locale'

// The simulator passes props the renderer's declared props do not list
// (documentId, getNode, ...); they reach the page renderer as they are.
const SchemaRenderer = LowCodeRenderer as unknown as ComponentType<
  Record<string, any>
>

// patch cloneElement avoid lost keyProps
const originCloneElement = window.React.cloneElement
;(window as any).React.cloneElement = (
  child: any,
  { _leaf, ...props }: any = {},
  ...rest: any[]
) => {
  if (child.ref && props.ref) {
    const dRef = props.ref
    const cRef = child.ref
    props.ref = (x: any) => {
      if (cRef) {
        if (typeof cRef === 'function') {
          cRef(x)
        } else {
          try {
            cRef.current = x
          } catch (e) {
            console.error(e)
          }
        }
      }
      if (dRef) {
        if (typeof dRef === 'function') {
          dRef(x)
        } else {
          try {
            dRef.current = x
          } catch (e) {
            console.error(e)
          }
        }
      }
    }
  }
  return originCloneElement(child, props, ...rest)
}

export default class SimulatorRendererView extends Component<{
  rendererContainer: SimulatorRendererContainer
}> {
  render() {
    const { rendererContainer } = this.props
    return (
      <HistoryRouter history={rendererContainer.history}>
        <Layout rendererContainer={rendererContainer}>
          <DocumentRoutes rendererContainer={rendererContainer} />
        </Layout>
      </HistoryRouter>
    )
  }
}

/** A router on the simulator's memory history (its pages' navigation). */
function HistoryRouter({
  history,
  children,
}: {
  history: MemoryHistory
  children: ReactNode
}) {
  const [state, setState] = useState({
    action: history.action,
    location: history.location,
  })
  useLayoutEffect(() => history.listen(setState), [history])
  return (
    <Router
      location={state.location}
      navigationType={state.action}
      navigator={history}
    >
      {children}
    </Router>
  )
}

/** A route per document: its file name as the path. */
export class DocumentRoutes extends Component<{
  rendererContainer: SimulatorRendererContainer
}> {
  render() {
    const { rendererContainer } = this.props
    return (
      <Routes>
        {rendererContainer.documentInstances.map((instance) => (
          <Route
            path={instance.path}
            key={instance.id}
            element={
              <Renderer
                documentInstance={instance}
                rendererContainer={rendererContainer}
              />
            }
          />
        ))}
      </Routes>
    )
  }
}
observer(DocumentRoutes)
function ucfirst(s: string) {
  return s.charAt(0).toUpperCase() + s.substring(1)
}
function getDeviceView(view: any, device: string, mode: string) {
  if (!view || typeof view === 'string') {
    return view
  }

  // compatible vision Mobile | Preview
  device = ucfirst(device)
  if (device === 'Mobile' && view.hasOwnProperty(device)) {
    view = view[device]
  }
  mode = ucfirst(mode)
  if (mode === 'Preview' && view.hasOwnProperty(mode)) {
    view = view[mode]
  }
  return view
}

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

class Renderer extends Component<{
  rendererContainer: SimulatorRendererContainer
  documentInstance: DocumentInstance
}> {
  startTime: number | null = null
  schemaChangedSymbol = false

  componentDidUpdate() {
    this.recordTime()
  }

  recordTime() {
    if (this.startTime) {
      const time = Date.now() - this.startTime
      const nodeCount = host.designer.currentDocument?.getNodeCount?.()
      host.designer.editor?.eventBus.emit(GlobalEvent.Node.Rerender, {
        componentName: 'Renderer',
        type: 'All',
        time,
        nodeCount,
      })
    }
  }

  componentDidMount() {
    this.recordTime()
  }

  getSchemaChangedSymbol = () => {
    return this.schemaChangedSymbol
  }

  setSchemaChangedSymbol = (symbol: boolean) => {
    this.schemaChangedSymbol = symbol
  }

  render() {
    const { documentInstance, rendererContainer: renderer } = this.props
    const { container, document } = documentInstance
    const { designMode, device, locale } = container
    const messages = container.context?.utils?.i18n?.messages || {}
    this.startTime = Date.now()
    this.schemaChangedSymbol = false

    if (!container.autoRender || isRendererDetached()) {
      return null
    }

    const { intl } = createIntl(locale)

    return (
      <SchemaRenderer
        locale={locale}
        messages={messages}
        schema={documentInstance.schema}
        components={container.components}
        appHelper={container.context}
        designMode={designMode}
        device={device}
        documentId={document.id}
        // not members of the container, so always undefined
        suspended={(renderer as { suspended?: boolean }).suspended}
        self={(renderer as { scope?: unknown }).scope}
        getSchemaChangedSymbol={this.getSchemaChangedSymbol}
        setSchemaChangedSymbol={this.setSchemaChangedSymbol}
        getNode={(id: string) => documentInstance.getNode(id) as Node}
        rendererName="PageRenderer"
        thisRequiredInJSE={host.thisRequiredInJSE}
        notFoundComponent={host.notFoundComponent}
        faultComponent={host.faultComponent}
        faultComponentMap={host.faultComponentMap}
        customCreateElement={(Component: any, props: any, children: any) => {
          const { __id, ...viewProps } = props
          viewProps.componentId = __id
          const leaf = documentInstance.getNode(__id) as Node
          viewProps._componentName = leaf?.componentName
          // 如果是容器 && 无children && 高宽为空 增加一个占位容器，方便拖动
          if (
            !viewProps.dataSource &&
            leaf?.isContainer() &&
            (children == null ||
              (Array.isArray(children) && !children.length)) &&
            (!viewProps.style || Object.keys(viewProps.style).length === 0)
          ) {
            let defaultPlaceholder = intl(
              'Drag and drop components or templates here',
            )
            const lockedNode = getClosestNode(leaf, (node) => {
              return node?.getExtraProp('isLocked')?.getValue() === true
            })
            if (lockedNode) {
              defaultPlaceholder = intl(
                'Locked elements and child elements cannot be edited',
              )
            }
            children = (
              <div
                className={cn('lc-container-placeholder', {
                  'lc-container-locked': !!lockedNode,
                })}
                style={viewProps.placeholderStyle}
              >
                {viewProps.placeholder || defaultPlaceholder}
              </div>
            )
          }
          if (viewProps._componentName === 'a') {
            // biome-ignore lint/performance/noDelete: the key must be absent, not undefined
            delete viewProps.href
          }
          if (!isReactComponent(Component)) {
            console.error(
              `${viewProps._componentName} is not a react component!`,
            )
            return null
          }

          // children as arguments: one child is not an array (React.Children.only);
          // none still overrides a `children` of the props
          const kids =
            children == null
              ? [undefined]
              : Array.isArray(children)
                ? children
                : [children]
          return createElement(
            getDeviceView(Component, device, designMode),
            viewProps,
            ...kids,
          )
        }}
        __host={host}
        __container={container}
        onCompGetRef={(schema: any, ref: ReactInstance | null) => {
          documentInstance.mountInstance(schema.id, ref)
        }}
        enableStrictNotFoundMode={host.enableStrictNotFoundMode}
      />
    )
  }
}
observer(Renderer)
