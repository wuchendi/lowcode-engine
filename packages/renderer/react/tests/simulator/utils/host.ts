import { uiComponents } from '../../renderer/fixtures/ui-components'
import defaultSchema from '../schema/basic'
import { Page } from './components'

class Designer {
  componentsMap = {
    ...uiComponents,
    Page,
  }
}

class Host {
  designer = new Designer()

  connect = () => {}

  effect = (fn: Function) => {
    fn()
  }

  autoRender = true

  componentsConsumer = {
    consume() {},
  }

  schema = defaultSchema

  /** Listeners of the root node, told of `mockSchema`. */
  private rootListeners = new Set<() => void>()

  private listen = (listener: () => void) => {
    this.rootListeners.add(listener)
    return () => this.rootListeners.delete(listener)
  }

  document = {
    id: '1',
    path: '/',
    fileName: '',
    export: () => this.schema,
    getNode: () => null,
    rootNode: {
      id: 'root',
      export: () => this.schema,
      onPropChange: this.listen,
      onChildrenChange: this.listen,
    },
  }

  project = {
    documents: [this.document],
    currentDocument: this.document,
    get: () => ({}),
  }

  setInstance() {}

  designMode = 'design'

  get() {}

  injectionConsumer = {
    consume() {},
  }

  i18nConsumer = {
    consume() {},
  }

  /** Test helpers below */

  /** A designer node of the mocked schema, as the canvas uses it. */
  fakeNode = (id: string, componentName = id) => {
    const find = (node: any): any => {
      if (!node || typeof node !== 'object') return null
      if (node.id === id) return node
      for (const child of [].concat(node.children ?? [])) {
        const found = find(child)
        if (found) return found
      }
      return null
    }
    return {
      id,
      componentName,
      isContainer: () => false,
      export: () => find(this.schema),
      onPropChange: () => () => {},
      onChildrenChange: () => () => {},
    }
  }

  mockSchema = (schema: any) => {
    this.schema = schema
    this.rootListeners.forEach((listener) => listener())
  }
}

if (!(window as any).LCSimulatorHost) {
  ;(window as any).LCSimulatorHost = new Host()
}

export default (window as any).LCSimulatorHost
