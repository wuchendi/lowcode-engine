/**
 * 设计态编辑器上下文
 */

import type { IPublicApiSetters as Setters } from '@cdlab996/lowcode-types'
import { createContext } from 'react'

interface IEditorContext {
  setters?: Setters | null
}

export const EditorContext = createContext<IEditorContext>({})
