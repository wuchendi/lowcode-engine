import type {
  IPublicApiProject,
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

/** The texts of the pane's editors. */
export interface PaneCode {
  js: string
  css: string
}

let lastEditors = 0

/** The texts of a document in the pane. */
export class PaneDocument {
  /** What the editors show: the saved texts, or unsaved edits. */
  edited: PaneCode
  /** What the editors were last given. */
  given: PaneCode
  /** Of its own editors: another one when they have to be new ones. */
  editors = ++lastEditors

  constructor(
    /** The texts of the document the edits are based on. */
    public saved: PaneCode,
  ) {
    this.edited = saved
    this.given = saved
  }

  get isEdited() {
    return (
      this.edited.js !== this.saved.js || this.edited.css !== this.saved.css
    )
  }

  /** The user changed a text. */
  edit(code: Partial<PaneCode>) {
    this.edited = { ...this.edited, ...code }
  }

  /** Gives the editors other texts. */
  give(code: Partial<PaneCode>) {
    for (const tab of ['js', 'css'] as const) {
      const text = code[tab] ?? this.edited[tab]
      // An editor given the same text again keeps the one typed since
      if (text !== this.edited[tab] && text === this.given[tab]) {
        this.editors = ++lastEditors
      }
    }
    this.edited = { ...this.edited, ...code }
    this.given = this.edited
  }

  /** Shows the texts of the document. */
  show(saved: PaneCode) {
    this.give(saved)
    this.saved = saved
  }
}

const paneDocuments = new WeakMap<object, PaneDocument>()

/** The texts of a document, kept as long as it exists. */
export function paneDocument(doc: object, read: () => PaneCode) {
  let texts = paneDocuments.get(doc)
  if (!texts) {
    texts = new PaneDocument(read())
    paneDocuments.set(doc, texts)
  }
  return texts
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

/** What reads the unsaved code of the source pane, by the project it is in */
const readers = new WeakMap<IPublicApiProject, () => string | undefined>()

/** The code of the project's source pane, when it has unsaved edits. */
export const unsavedCode = (project: IPublicApiProject) =>
  readers.get(project)?.()

/** Tells where the unsaved code is; returns the disposer. */
export function setUnsavedCode(
  project: IPublicApiProject,
  read: () => string | undefined,
) {
  readers.set(project, read)
  return () => {
    if (readers.get(project) === read) readers.delete(project)
  }
}
