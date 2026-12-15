import type { Asset, AssetList } from '@cdlab996/lowcode-protocol'
import {
  AssetLevel,
  AssetType,
  assetBundle,
  assetItem,
} from '@cdlab996/lowcode-protocol'
import type { CanvasRenderer } from '@cdlab996/lowcode-shared/canvas'
import type { IPublicTypePackage } from '@cdlab996/lowcode-types'

/**
 * A library of the canvas, a UMD bundle:
 * `{ package: 'bizcharts', library: 'BizCharts', urls: ['…/BizCharts.js'] }`.
 *
 * `library` is the global of the bundle; `exportName` is a second name of
 * it, for materials built with another one; `editUrls` replace `urls`.
 */
export type LibraryItem = IPublicTypePackage & {
  package: string
  library: string
  urls?: Asset
  editUrls?: Asset
}

/** What a frame is written with. */
export interface FrameAssets {
  environment?: Asset
  extraEnvironment?: Asset
  library?: LibraryItem[]
  theme?: Asset
  simulatorUrl: Asset
}

const defaultEnvironment = [
  assetItem(
    AssetType.JSText,
    'window.React=parent.React;window.ReactDOM=parent.ReactDOM;window.__is_simulator_env__=true;',
    undefined,
    'react',
  ),
  assetItem(
    AssetType.JSText,
    'window.__REACT_DEVTOOLS_GLOBAL_HOOK__ = window.parent.__REACT_DEVTOOLS_GLOBAL_HOOK__;',
  ),
]

/** The libraries and the assets of the canvas. */
export class CanvasResources {
  /** Package name to global */
  readonly libraryMap: Record<string, string> = {}

  /** The libraries whose global is a promise, until they are loaded */
  private pending: Record<string, LibraryItem> = {}

  /** Libraries added after the initial ones */
  private added: LibraryItem[] = []

  /** The assets of a new frame, with the libraries added to earlier ones. */
  forFrame(assets: FrameAssets): AssetList {
    return [
      assetBundle(
        assets.environment || defaultEnvironment,
        AssetLevel.Environment,
      ),
      assetBundle(assets.extraEnvironment, AssetLevel.Environment),
      assetBundle(
        this.register([...(assets.library ?? []), ...this.added]),
        AssetLevel.Library,
      ),
      assetBundle(assets.theme, AssetLevel.Theme),
      assetBundle(assets.simulatorUrl, AssetLevel.Runtime),
    ]
  }

  /** Adds libraries, or replaces added ones; returns their assets. */
  add(library: LibraryItem[]): AssetList {
    const names = new Set(library.map((item) => item.package))
    this.added = [
      ...this.added.filter((item) => !names.has(item.package)),
      ...library,
    ]
    return this.register(library)
  }

  async loadAsync(renderer: CanvasRenderer): Promise<void> {
    const { pending } = this
    if (Object.keys(pending).length === 0) return
    this.pending = {}
    await renderer.loadAsyncLibrary(pending)
  }

  private register(libraries: LibraryItem[]): AssetList {
    const aliases: string[] = []
    const calls: string[] = []
    const urls: AssetList = []
    for (const item of libraries) {
      const { library, exportName, exportSourceLibrary } = item
      this.libraryMap[item.package] = library
      if (item.async) this.pending[item.package] = item
      if (exportName && library) {
        aliases.push(
          `Object.defineProperty(window,'${exportName}',{get:()=>window.${library}});`,
        )
      }
      if (item.exportMode === 'functionCall' && exportSourceLibrary) {
        calls.push(
          `window["${library}"] = window["${exportSourceLibrary}"]("${library}", "${item.package}");`,
        )
      }
      urls.push(item.editUrls || item.urls)
    }
    return [
      assetItem(AssetType.JSText, aliases.join('')),
      ...urls,
      assetItem(AssetType.JSText, calls.join('')),
    ]
  }
}
