import type {
  BuiltinSimulatorRenderer,
  DocumentModel,
} from '@cdlab996/lowcode-designer'
import type { AppContext } from '@cdlab996/lowcode-renderer-core'
import type { IPublicTypeComponentSchema } from '@cdlab996/lowcode-types'
import type {
  ComponentInstance,
  MemoryRouter,
  MountedApp,
  VueComponent,
} from '../adapter'
import type {
  ComponentsMapItem,
  DesignOptions,
  RendererConfig,
  RendererProps,
} from '../renderer'
import type { CompRootData, NodeOwners } from './utils'

export type { ComponentInstance }

export interface SimulatorViewLayout {
  Component?: VueComponent
  componentName?: string
  props?: Record<string, unknown>
}

// The designer types `createComponent` and `getComponent` with React
// components; this simulator works with Vue components, so both members are
// redeclared with Vue types.
export interface VueSimulatorRenderer
  extends Omit<BuiltinSimulatorRenderer, 'createComponent' | 'getComponent'> {
  createComponent(schema: IPublicTypeComponentSchema): VueComponent | null
  getComponent(componentName: string): VueComponent | null
  app: MountedApp | null
  config: RendererConfig
  router: MemoryRouter
  layout: SimulatorViewLayout
  device: string
  locale: string | undefined
  designMode: string
  libraryMap: Record<string, string>
  components: Record<string, VueComponent>
  autoRender: boolean
  componentsMap: Record<string, ComponentsMapItem>
  documentInstances: DocumentInstance[]
  requestHandlersMap: Record<string, CallableFunction>
  dispose(): void
  rerender(): void
  getCurrentDocument(): DocumentInstance | undefined
}

export interface DocumentInstance {
  readonly id: string
  readonly key: string
  readonly path: string
  readonly document: DocumentModel
  readonly instancesMap: Map<string, ComponentInstance[]>
  /** The live schema of the root node. */
  readonly rootSchema: RendererProps['schema'] | null
  /** What the scope of the page reads from the project. */
  readonly app: AppContext
  /** The live node schemas and the instances of the canvas. */
  readonly design: DesignOptions
  getComponentInstance(id: number): ComponentInstance | null
  /** What the component instance of an id shows on the canvas. */
  findDOMNodes(id: number): (Element | Text)[] | null
  /** The node of a component instance. */
  getRootData(instance: ComponentInstance): CompRootData | undefined
  /**
   * The nodes by the DOM nodes that the components have at the moment, in
   * their place and elsewhere (teleported).
   */
  getOwners(): NodeOwners
  mountInstance(id: string, instance: ComponentInstance | null): void
  unmountInstance(id: string, instance: ComponentInstance): void
  rerender(): void
}
