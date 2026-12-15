import { isCSSUrl, isObject } from './check'
import { createDefer } from './create-defer'
import { evaluate, load } from './script'

/** Load order of assets: a lower level loads first. */
export const AssetLevel = {
  /** Environment libraries (Vue, React) */
  Environment: 1,
  /** Base libraries (lodash, component libraries) */
  Library: 2,
  Theme: 3,
  Runtime: 4,
  /** Business components */
  Components: 5,
  /** Application and pages */
  App: 6,
} as const
export type AssetLevel = (typeof AssetLevel)[keyof typeof AssetLevel]

export const AssetLevels: AssetLevel[] = Object.values(AssetLevel)

export const AssetType = {
  JSUrl: 'jsUrl',
  CSSUrl: 'cssUrl',
  CSSText: 'cssText',
  JSText: 'jsText',
  Bundle: 'bundle',
} as const
export type AssetType = (typeof AssetType)[keyof typeof AssetType]

export interface AssetItem {
  type: AssetType
  content?: string | null
  device?: string
  level?: AssetLevel
  id?: string
  scriptType?: string
}

export interface AssetBundle {
  type: typeof AssetType.Bundle
  level?: AssetLevel
  assets?: Asset | null
}

export type AssetList = Array<Asset | undefined | null>

/** An item, a bundle, a list of assets, or a URL (`.css` is a style). */
export type Asset = AssetList | AssetBundle | AssetItem | string

export function isAssetItem(obj: unknown): obj is AssetItem {
  return isObject(obj) && !!obj.type
}

export function isAssetBundle(obj: unknown): obj is AssetBundle {
  return isObject(obj) && obj.type === AssetType.Bundle
}

export function assetBundle(
  assets?: Asset | null,
  level?: AssetLevel,
): AssetBundle | null {
  return assets ? { type: AssetType.Bundle, assets, level } : null
}

export function assetItem(
  type: AssetType,
  content?: string | null,
  level?: AssetLevel,
  id?: string,
): AssetItem | null {
  return content ? { type, content, level, id } : null
}

type AssetBuckets = Record<string, AssetItem[]>

function parseAssetList(
  scripts: AssetBuckets,
  styles: AssetBuckets,
  assets: AssetList,
  level?: AssetLevel,
) {
  for (const asset of assets) {
    parseAsset(scripts, styles, asset, level)
  }
}

function parseAsset(
  scripts: AssetBuckets,
  styles: AssetBuckets,
  asset: Asset | undefined | null,
  level?: AssetLevel,
) {
  if (!asset) {
    return
  }
  if (Array.isArray(asset)) {
    return parseAssetList(scripts, styles, asset, level)
  }

  if (isAssetBundle(asset)) {
    if (asset.assets) {
      if (Array.isArray(asset.assets)) {
        parseAssetList(scripts, styles, asset.assets, asset.level || level)
      } else {
        parseAsset(scripts, styles, asset.assets, asset.level || level)
      }
      return
    }
    return
  }

  if (!isAssetItem(asset)) {
    asset = assetItem(
      isCSSUrl(asset) ? AssetType.CSSUrl : AssetType.JSUrl,
      asset,
      level,
    )!
  }

  let lv = asset.level || level

  if (!lv || !AssetLevels.includes(lv)) {
    lv = AssetLevel.App
  }

  asset.level = lv
  if (asset.type === AssetType.CSSUrl || asset.type === AssetType.CSSText) {
    styles[lv].push(asset)
  } else {
    scripts[lv].push(asset)
  }
}

export class StylePoint {
  private lastContent: string | undefined

  private lastUrl: string | undefined

  private placeholder: Element | Text

  readonly id: string | undefined

  readonly level: number

  constructor(level: number, id?: string) {
    this.level = level
    if (id) {
      this.id = id
    }
    let placeholder: Element | Text | null = null
    if (id) {
      placeholder = document.head.querySelector(`style[data-id="${id}"]`)
    }
    if (!placeholder) {
      placeholder = document.createTextNode('')
      const meta = document.head.querySelector(`meta[level="${level}"]`)
      if (meta) {
        document.head.insertBefore(placeholder, meta)
      } else {
        document.head.appendChild(placeholder)
      }
    }
    this.placeholder = placeholder
  }

  applyText(content: string) {
    if (this.lastContent === content) {
      return
    }
    this.lastContent = content
    this.lastUrl = undefined
    const element = document.createElement('style')
    element.setAttribute('type', 'text/css')
    if (this.id) {
      element.setAttribute('data-id', this.id)
    }
    element.appendChild(document.createTextNode(content))
    document.head.insertBefore(
      element,
      this.placeholder.parentNode === document.head
        ? this.placeholder.nextSibling
        : null,
    )
    document.head.removeChild(this.placeholder)
    this.placeholder = element
  }

  applyUrl(url: string) {
    if (this.lastUrl === url) {
      return
    }
    this.lastContent = undefined
    this.lastUrl = url
    const element = document.createElement('link')
    element.onload = onload
    element.onerror = onload

    const i = createDefer()
    function onload(e: Event | string) {
      element.onload = null
      element.onerror = null
      if (typeof e !== 'string' && e.type === 'load') {
        i.resolve()
      } else {
        i.reject()
      }
    }

    element.href = url
    element.rel = 'stylesheet'
    if (this.id) {
      element.setAttribute('data-id', this.id)
    }
    document.head.insertBefore(
      element,
      this.placeholder.parentNode === document.head
        ? this.placeholder.nextSibling
        : null,
    )
    document.head.removeChild(this.placeholder)
    this.placeholder = element
    return i.promise()
  }
}

/** A package whose global may be a promise of the library. */
export interface AsyncLibrary {
  library: string
  async?: boolean
  exportMode?: 'functionCall'
  exportSourceLibrary?: string
}

export class AssetLoader {
  async load(asset: Asset) {
    const styles: AssetBuckets = {}
    const scripts: AssetBuckets = {}
    AssetLevels.forEach((lv) => {
      styles[lv] = []
      scripts[lv] = []
    })
    parseAsset(scripts, styles, asset)
    const styleQueue: AssetItem[] = styles[AssetLevel.Environment].concat(
      styles[AssetLevel.Library],
      styles[AssetLevel.Theme],
      styles[AssetLevel.Runtime],
      styles[AssetLevel.App],
    )
    const scriptQueue: AssetItem[] = scripts[AssetLevel.Environment].concat(
      scripts[AssetLevel.Library],
      scripts[AssetLevel.Theme],
      scripts[AssetLevel.Runtime],
      scripts[AssetLevel.App],
    )
    await Promise.all(
      styleQueue.map(({ content, level, type, id }) =>
        this.loadStyle(content, level!, type === AssetType.CSSUrl, id),
      ),
    )
    await Promise.all(
      scriptQueue.map(({ content, type, scriptType }) =>
        this.loadScript(content, type === AssetType.JSUrl, scriptType),
      ),
    )
  }

  private stylePoints = new Map<string, StylePoint>()

  private loadStyle(
    content: string | undefined | null,
    level: AssetLevel,
    isUrl?: boolean,
    id?: string,
  ) {
    if (!content) {
      return
    }
    let point: StylePoint | undefined
    if (id) {
      point = this.stylePoints.get(id)
      if (!point) {
        point = new StylePoint(level, id)
        this.stylePoints.set(id, point)
      }
    } else {
      point = new StylePoint(level)
    }
    return isUrl ? point.applyUrl(content) : point.applyText(content)
  }

  private loadScript(
    content: string | undefined | null,
    isUrl?: boolean,
    scriptType?: string,
  ) {
    if (!content) {
      return
    }
    return isUrl ? load(content, scriptType) : evaluate(content, scriptType)
  }

  /**
   * Waits for the libraries whose global is a promise, and puts each in its
   * place: the module, or what it returns for `exportMode: 'functionCall'`.
   */
  async loadAsyncLibrary(libraries: Record<string, AsyncLibrary>) {
    const globals = window as unknown as Record<string, any>
    await Promise.all(
      Object.values(libraries)
        .filter((item) => item.async)
        .map(async ({ library, exportMode, exportSourceLibrary }) => {
          const module = await globals[library]
          // Another source library makes it from a script of the canvas
          const called =
            exportMode === 'functionCall' &&
            (exportSourceLibrary == null || exportSourceLibrary === library)
          globals[library] = called ? module() : module
        }),
    )
  }
}
