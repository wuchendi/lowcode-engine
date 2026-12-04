import type { Monaco } from '@monaco-editor/loader'
import loader from '@monaco-editor/loader'
import isEqual from 'lodash/isEqual'
import type { EditorMeta } from './controller'
import { controller } from './controller'

const LOADING = '__lowcodeMonacoLoading'

/**
 * Resolves once the stylesheet editor.main.js appends has loaded (or failed):
 * an editor created before it renders unstyled.
 */
function stylesLoaded(monaco: Monaco): Promise<Monaco> {
  const link = document.querySelector<HTMLLinkElement>(
    'link[href*="editor.main.css"]',
  )
  if (!link || link.sheet) return Promise.resolve(monaco)
  return new Promise((resolve) => {
    link.addEventListener('load', () => resolve(monaco), { once: true })
    link.addEventListener('error', () => resolve(monaco), { once: true })
  })
}

/**
 * Loads Monaco once per page: every copy of this package (the designer app,
 * engine-ext and plugin bundles each carry one) shares the loading promise on
 * `window`, so the AMD loader is never injected twice.
 */
function initMonaco(): Promise<Monaco> {
  const page = window as unknown as Record<string, unknown>
  // editor.main.js sets window.monaco before its stylesheet has loaded
  if (page[LOADING]) return page[LOADING] as Promise<Monaco>
  if (page.monaco) return Promise.resolve(page.monaco as Monaco)
  page[LOADING] = loader
    .init()
    .then(stylesLoaded)
    .catch((error) => {
      page[LOADING] = undefined
      throw error
    })
  return page[LOADING] as Promise<Monaco>
}

export const getSingletonMonaco = (() => {
  let monaco: Monaco
  let prevOptions: any
  return async (options?: any) => {
    if (!monaco || !isEqual(prevOptions, options)) {
      const hasConfig = Object.keys(options || {}).length > 0
      loader.config(
        hasConfig
          ? options
          : {
              paths: {
                vs: 'https://g.alicdn.com/code/lib/monaco-editor/0.33.0/min/vs',
              },
            },
      )
      // eslint-disable-next-line require-atomic-updates
      monaco = await initMonaco()
      // eslint-disable-next-line require-atomic-updates
      prevOptions = options
    }
    return monaco
  }
})()

export const getCommonMonaco = (config: any): Promise<Monaco> => {
  if (config) {
    loader.config(config)
  } else {
    loader.config({
      paths: {
        vs: 'https://g.alicdn.com/code/lib/monaco-editor/0.31.1/min/vs',
      },
    })
  }
  return initMonaco()
}

export function getMonaco(config?: any) {
  const hasConfig = Object.keys(config || {}).length > 0
  const monacoConfig = hasConfig ? config : undefined
  return controller.getMeta().singleton
    ? getSingletonMonaco(monacoConfig)
    : getCommonMonaco(monacoConfig)
}

export function configure(config: EditorMeta) {
  controller.updateMeta(config)
}
