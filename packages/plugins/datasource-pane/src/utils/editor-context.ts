/**
 * 设计态编辑器上下文
 */

import type {
  IPublicApiProject as Project,
  IPublicApiSetters as Setters,
} from '@cdlab996/lowcode-types'
import { createContext } from 'react'
import type Logger from 'zen-logger'

interface IEditorContext {
  project?: Project
  logger?: Logger
  setters?: Setters | null
}

export const EditorContext = createContext<IEditorContext>({})
