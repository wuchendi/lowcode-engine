import { definePlugin } from '@cdlab996/lowcode-engine'
import type {
  AssetsJson,
  DocumentModel,
  DocumentNode,
} from '@cdlab996/lowcode-types'
import { TransformStage } from '@cdlab996/lowcode-types'
import { intl } from '../locale'
import { componentDescription } from '../utils/components'

const isComponentDocument = (doc: DocumentModel) =>
  doc.root?.componentName === 'Component'

/**
 * Registers every Component document of the project as a low-code component
 * of the components pane, and refreshes it when the document changes.
 */
export default definePlugin({
  name: 'LowCodeComponentsPlugin',
  setup(ctx) {
    const { project, material, canvas } = ctx

    const register = () => {
      const components = project.documents
        .filter(isComponentDocument)
        .map((doc) => {
          const root = doc.exportSchema(TransformStage.Save)
          const description = componentDescription(
            root as never,
            intl('LowCodeComponents'),
          )
          return {
            ...description,
            configure: {
              ...description.configure,
              component: {
                ...description.configure.component,
                // Not inside its own document
                nestingRule: {
                  parentWhitelist: (parent: DocumentNode) =>
                    parent?.document?.id !== doc.id,
                },
              },
            },
          }
        })
      if (components.length > 0) {
        material.loadIncrementalAssets({
          version: '',
          components,
        } as unknown as AssetsJson)
      }
    }

    let timer: ReturnType<typeof setTimeout> | undefined
    ctx.onDispose(() => clearTimeout(timer))
    const registerLater = () => {
      clearTimeout(timer)
      timer = setTimeout(register, 500)
    }
    const watched = new Set<string>()
    const watch = (doc: DocumentModel) => {
      if (watched.has(doc.id) || !isComponentDocument(doc)) return
      watched.add(doc.id)
      ctx.onDispose(doc.history.onChangeState(registerLater))
      ctx.onDispose(doc.onImportSchema(registerLater))
    }

    canvas.onReady(() => {
      for (const doc of project.documents) watch(doc)
      register()
    })
    project.onChangeDocument((doc) => {
      watch(doc)
      register()
    })
  },
})
