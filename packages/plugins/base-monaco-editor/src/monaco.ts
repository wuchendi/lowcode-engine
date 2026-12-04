/** The Monaco API of the editors: all of `monaco-editor` but its LSP client. */
export type Monaco = Omit<typeof import('monaco-editor'), 'lsp'>

/** Loads Monaco and resolves once its styles are applied. */
export type MonacoLoader = () => Promise<Monaco>

const LOADER = '__lowcodeMonacoLoader'
const LOADING = '__lowcodeMonacoLoading'

interface Page {
  [LOADER]?: MonacoLoader
  [LOADING]?: Promise<Monaco>
}

const page = window as Page

/**
 * Registers how the page loads Monaco, before the first editor opens: every
 * copy of this package on the page (the app, the setters and plugin bundles
 * each carry one) then uses it. Without one, `monaco-editor` is imported.
 */
export function setMonacoLoader(load: MonacoLoader) {
  page[LOADER] = load
}

/**
 * Loads Monaco once per page: the copies of this package share the loading
 * promise on `window`.
 */
export function getMonaco(): Promise<Monaco> {
  if (page[LOADING]) return page[LOADING]
  const load = page[LOADER] ?? (() => import('monaco-editor'))
  const loading = load().catch((error: unknown) => {
    page[LOADING] = undefined
    throw error
  })
  page[LOADING] = loading
  return loading
}
