import { PluginContextToken } from '@cdlab996/lowcode-engine-core'
import type { AssetList } from '@cdlab996/lowcode-protocol'
import {
  AssetLevel,
  AssetLevels,
  AssetType,
  assetItem,
  isAssetBundle,
  isAssetItem,
  isCSSUrl,
} from '@cdlab996/lowcode-protocol'
import type { CanvasHost } from '@cdlab996/lowcode-shared/canvas'
import type { BuiltinSimulatorHost } from './host'

/** Writes the document of the frame; resolves when it has loaded. */
export function createSimulator(
  host: BuiltinSimulatorHost,
  canvasHost: CanvasHost,
  iframe: HTMLIFrameElement,
  vendors: AssetList = [],
): Promise<void> {
  const win: any = iframe.contentWindow
  const doc = iframe.contentDocument!

  win.lowcodeEngine = host.designer.services.get(PluginContextToken)
  win.lowcodeCanvas = canvasHost
  win._ = window._

  const styles: any = {}
  const scripts: any = {}
  AssetLevels.forEach((lv) => {
    styles[lv] = []
    scripts[lv] = []
  })

  function parseAssetList(assets: AssetList, level?: AssetLevel) {
    for (let asset of assets) {
      if (!asset) {
        continue
      }
      if (isAssetBundle(asset)) {
        if (asset.assets) {
          parseAssetList(
            Array.isArray(asset.assets) ? asset.assets : [asset.assets],
            asset.level || level,
          )
        }
        continue
      }
      if (Array.isArray(asset)) {
        parseAssetList(asset, level)
        continue
      }
      if (!isAssetItem(asset)) {
        asset = assetItem(
          isCSSUrl(asset) ? AssetType.CSSUrl : AssetType.JSUrl,
          asset,
          level,
        )!
      }
      const id = asset.id ? ` data-id="${asset.id}"` : ''
      const lv = asset.level || level || AssetLevel.Environment
      const scriptType = asset.scriptType ? ` type="${asset.scriptType}"` : ''
      if (asset.type === AssetType.JSUrl) {
        scripts[lv].push(
          `<script src="${asset.content}"${id}${scriptType}></script>`,
        )
      } else if (asset.type === AssetType.JSText) {
        scripts[lv].push(`<script${id}${scriptType}>${asset.content}</script>`)
      } else if (asset.type === AssetType.CSSUrl) {
        styles[lv].push(
          `<link rel="stylesheet" href="${asset.content}"${id} />`,
        )
      } else if (asset.type === AssetType.CSSText) {
        styles[lv].push(`<style type="text/css"${id}>${asset.content}</style>`)
      }
    }
  }

  parseAssetList(vendors)

  const styleFrags = Object.keys(styles)
    .map((key) => {
      return `${styles[key].join('\n')}<meta level="${key}" />`
    })
    .join('')
  const scriptFrags = Object.keys(scripts)
    .map((key) => {
      return scripts[key].join('\n')
    })
    .join('')

  doc.open()
  doc.write(`
<!doctype html>
<html class="engine-design-mode">
  <head><meta charset="utf-8"/>
    ${styleFrags}
  </head>
  <body>
    ${scriptFrags}
  </body>
</html>`)
  doc.close()

  return new Promise((resolve) => {
    if (host.renderer) {
      return resolve()
    }
    const loaded = () => {
      resolve()
      win.removeEventListener('load', loaded)
    }
    win.addEventListener('load', loaded)
  })
}
