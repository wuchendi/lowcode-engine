import { globalLocale } from '@cdlab996/lowcode-engine-core'
import type {
  CanvasDocument,
  CanvasHost,
  CanvasLayout,
  CanvasNode,
  CanvasState,
} from '@cdlab996/lowcode-shared/canvas'
import { IPublicEnumTransformStage } from '@cdlab996/lowcode-types'
import type { IDocumentModel, INode } from '../document'
import type { CanvasController } from './controller'
import type { CanvasFrame } from './frame'

// One object per model: the canvases know the nodes by it
const nodes = new WeakMap<INode, CanvasNode>()
const documents = new WeakMap<IDocumentModel, CanvasDocument>()

export function canvasNode(node: INode): CanvasNode {
  let result = nodes.get(node)
  if (!result) {
    result = {
      id: node.id,
      get isContainer() {
        return node.isContainer()
      },
      get isLocked() {
        for (let up: INode | null = node; up; up = up.parent) {
          if (up.isLocked) return true
        }
        return false
      },
      get noPlaceholder() {
        const { configure } = node.componentMeta.getMetadata()
        return !!configure.component?.noPlaceholder
      },
      export: () => node.export(IPublicEnumTransformStage.Render),
      onPropChange: (listener) => node.onPropChange(listener),
      onChildrenChange: (listener) =>
        node.onChildrenChange(listener) ?? (() => {}),
    }
    nodes.set(node, result)
  }
  return result
}

export function canvasDocument(document: IDocumentModel): CanvasDocument {
  let result = documents.get(document)
  if (!result) {
    result = {
      get id() {
        return document.id
      },
      get fileName() {
        return document.fileName
      },
      get root() {
        return document.rootNode && canvasNode(document.rootNode)
      },
      getNode(id) {
        const node = document.getNode(id)
        return node && canvasNode(node)
      },
    }
    documents.set(document, result)
  }
  return result
}

/** What the canvas in the frame gets of the designer. */
export function createCanvasHost(
  controller: CanvasController,
  frame: CanvasFrame,
): CanvasHost {
  const { project, options } = controller
  const state: CanvasState = {
    get documents() {
      return project.documents.map(canvasDocument)
    },
    get currentDocument() {
      const { currentDocument } = project
      return currentDocument ? canvasDocument(currentDocument) : null
    },
    get designMode() {
      return options.designMode
    },
    get device() {
      return options.device
    },
    get locale() {
      return options.locale
    },
    get designerLocale() {
      return globalLocale.getLocale()
    },
    get layout() {
      return project.get('config')?.layout as CanvasLayout | undefined
    },
    get libraryMap() {
      return controller.resources.libraryMap
    },
    get componentsMap() {
      return controller.designer.componentsMap
    },
    get messages() {
      return project.i18n
    },
    get appHelper() {
      return controller.appHelper
    },
    get utils() {
      return project.get('utils')
    },
    get constants() {
      return project.get('constants')
    },
    get requestHandlers() {
      return options.requestHandlers
    },
  }
  return {
    state,
    effect: (fn) => frame.effect(fn),
    openDocument: (id) => void project.open(id),
    setInstances: (docId, nodeId, instances) =>
      controller.instances.set(docId, nodeId, instances as never),
    connect: frame.connect,
  }
}
