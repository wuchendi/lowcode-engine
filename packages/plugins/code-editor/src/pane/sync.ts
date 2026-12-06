import type {
  IPublicModelDocumentModel,
  IPublicTypeDisposable,
  IPublicTypeRootSchema,
} from '@cdlab996/lowcode-types'
import type { BlockCode, Framework } from '../frameworks'

type WatchedDocument = Pick<IPublicModelDocumentModel, 'onImportSchema'> & {
  history: Pick<IPublicModelDocumentModel['history'], 'onChangeCursor'>
}

/** Calls `fn` when the document is replaced from outside: a schema import or an undo / redo. */
export function onDocumentReplaced(
  doc: WatchedDocument,
  fn: () => void,
): IPublicTypeDisposable {
  const offImport = doc.onImportSchema(() => fn())
  const offCursor = doc.history.onChangeCursor(() => fn())
  return () => {
    offImport()
    offCursor()
  }
}

/**
 * The schema to save: the latest one of the document with the parts the pane
 * owns (the page code and what it compiles to, the css) replaced.
 */
export function mergePaneSchema(
  latest: IPublicTypeRootSchema,
  transform: (schema: IPublicTypeRootSchema) => IPublicTypeRootSchema | void,
  css: string,
): IPublicTypeRootSchema {
  const merged = transform(latest) ?? latest
  merged.css = css
  return merged
}

interface InsertedBlock {
  documentId: string
  name: string
  code: BlockCode
  /** Whether the saved code has it, as last seen. */
  saved: boolean
  /** Whether the edited code still has to get it. */
  pending: boolean
  /** The edited code without and with it, to follow an undo. */
  before?: string
  after?: string
}

/** Carries the blocks inserted into a page over to its unsaved code. */
export function createBlockMerge(insertBlock: Framework['insertBlock']) {
  const blocks: InsertedBlock[] = []
  const has = (code: string, name: string) =>
    new RegExp(`(?<![\\w$])${name.replace(/\$/g, '\\$&')}(?![\\w$])`).test(code)
  const of = (documentId: string) =>
    blocks.filter((block) => block.documentId === documentId)

  return {
    /** A block was inserted into the saved code of a page. */
    add(documentId: string, name: string, code: BlockCode) {
      blocks.push({ documentId, name, code, saved: false, pending: false })
    },
    /** The pane shows the saved code. */
    shown(documentId: string, saved: string) {
      for (const block of of(documentId)) {
        block.saved = has(saved, block.name)
        block.pending = false
      }
    },
    /**
     * The edited code with the blocks the saved code got since (insertion,
     * redo), without those it lost (undo) unless edited since. A block that
     * the edited code cannot take yet waits; `last` throws why instead.
     */
    merge(documentId: string, saved: string, edited: string, last = false) {
      let code = edited
      for (const block of of(documentId).reverse()) {
        const saves = has(saved, block.name)
        if (saves && !block.saved) block.pending = !has(code, block.name)
        if (!saves) {
          block.pending = false
          if (block.before !== undefined && code === block.after) {
            code = block.before
          }
        }
        block.saved = saves
      }
      for (const block of of(documentId)) {
        if (!block.pending) continue
        try {
          const after = insertBlock(code, block.name, block.code)
          Object.assign(block, { before: code, after, pending: false })
          code = after
        } catch (error) {
          if (last) throw error
        }
      }
      return code
    },
  }
}

export type BlockMerge = ReturnType<typeof createBlockMerge>

let readUnsaved: (() => string | undefined) | undefined

/** The code of the source pane, when it has unsaved edits. */
export const unsavedCode = () => readUnsaved?.()

/** Tells where the unsaved code is; returns the disposer. */
export function setUnsavedCode(read: () => string | undefined) {
  readUnsaved = read
  return () => {
    if (readUnsaved === read) readUnsaved = undefined
  }
}
