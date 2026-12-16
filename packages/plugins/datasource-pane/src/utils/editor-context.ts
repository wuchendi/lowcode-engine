/**
 * Design-time editor context
 */

import type { Setters as Setters } from '@cdlab996/lowcode-types'
import { createContext } from 'react'

interface IEditorContext {
  setters?: Setters | null
}

export const EditorContext = createContext<IEditorContext>({})
