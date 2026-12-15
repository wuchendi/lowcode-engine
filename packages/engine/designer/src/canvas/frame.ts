import type { AssetItem, AssetList } from '@cdlab996/lowcode-protocol'
import {
  AssetLevel,
  AssetLevels,
  AssetType,
  assetItem,
  isAssetBundle,
  isAssetItem,
  isCSSUrl,
} from '@cdlab996/lowcode-protocol'
import { Disposables } from '@cdlab996/lowcode-shared'
import type {
  CanvasHost,
  CanvasRenderer,
} from '@cdlab996/lowcode-shared/canvas'
import { effect, stop } from '@vue/reactivity'

/** One iframe of the canvas, from its first document to the loss of it. */
export class CanvasFrame {
  readonly window: Window

  readonly document: Document

  /** Connected by the simulator bundle as the document is written */
  renderer?: CanvasRenderer

  /** Whether the canvas can show its pages */
  ready = false

  /** What is released with the frame */
  readonly disposables = new Disposables()

  constructor(readonly iframe: HTMLIFrameElement) {
    this.window = iframe.contentWindow!
    this.document = this.window.document
  }

  /** Puts `globals` on the window and writes the document; waits for its load. */
  write(globals: Partial<Window>, assets: AssetList): Promise<void> {
    Object.assign(this.window, globals)
    this.document.open()
    this.document.write(documentOf(assets))
    this.document.close()
    if (this.renderer) return Promise.resolve()
    return new Promise((resolve) => {
      this.window.addEventListener('load', () => resolve(), { once: true })
    })
  }

  /**
   * Runs `fn` now and again after what it read of the designer's state
   * changes; returns a disposer. The canvas reads the designer's state
   * through it: its frame has a reactive system of its own.
   */
  effect(fn: () => void): () => void {
    const runner = effect(fn)
    return this.disposables.add(() => stop(runner))
  }

  readonly connect: CanvasHost['connect'] = (create) => {
    this.renderer = create(this.window.lowcodeCanvas!)
  }

  release() {
    this.ready = false
    this.renderer?.dispose()
    this.renderer = undefined
    this.window.lowcodeCanvas = undefined
    this.disposables.dispose()
  }
}

/** The document of a frame: its styles in the head, its scripts in the body. */
function documentOf(assets: AssetList): string {
  const styles = new Map(AssetLevels.map((level) => [level, [] as string[]]))
  const scripts = new Map(AssetLevels.map((level) => [level, [] as string[]]))

  const add = (list: AssetList, level?: AssetLevel) => {
    for (const asset of list) {
      if (!asset) continue
      if (Array.isArray(asset)) {
        add(asset, level)
      } else if (isAssetBundle(asset)) {
        add([asset.assets], asset.level || level)
      } else {
        const item = isAssetItem(asset) ? asset : itemOfUrl(asset)
        const at = item.level || level || AssetLevel.Environment
        const isStyle =
          item.type === AssetType.CSSUrl || item.type === AssetType.CSSText
        ;(isStyle ? styles : scripts).get(at)!.push(tagOf(item))
      }
    }
  }
  add(assets)

  // A style added later goes before the mark of its level
  const styleTags = [...styles].map(
    ([level, tags]) => `${tags.join('\n')}<meta level="${level}" />`,
  )
  const scriptTags = [...scripts.values()].map((tags) => tags.join('\n'))
  return `
<!doctype html>
<html class="engine-design-mode">
  <head><meta charset="utf-8"/>
    ${styleTags.join('')}
  </head>
  <body>
    ${scriptTags.join('')}
  </body>
</html>`
}

const itemOfUrl = (url: string): AssetItem =>
  assetItem(isCSSUrl(url) ? AssetType.CSSUrl : AssetType.JSUrl, url)!

function tagOf({ type, content, id, scriptType }: AssetItem): string {
  const dataId = id ? ` data-id="${id}"` : ''
  const typeOf = scriptType ? ` type="${scriptType}"` : ''
  switch (type) {
    case AssetType.JSUrl:
      return `<script src="${content}"${dataId}${typeOf}></script>`
    case AssetType.JSText:
      return `<script${dataId}${typeOf}>${content}</script>`
    case AssetType.CSSUrl:
      return `<link rel="stylesheet" href="${content}"${dataId} />`
    default:
      return `<style type="text/css"${dataId}>${content}</style>`
  }
}
