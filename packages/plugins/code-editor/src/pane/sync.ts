import type {
  IPublicModelDocumentModel,
  IPublicTypeDisposable,
  IPublicTypeRootSchema,
} from '@cdlab996/lowcode-types'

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
