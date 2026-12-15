import { AssetLoader } from '@cdlab996/lowcode-protocol'
import type {
  IPublicTypeAssetsJson,
  IPublicTypeRemoteComponentDescription,
} from '@cdlab996/lowcode-types'
import { shallowRef } from '@vue/reactivity'
import { assetsTransform } from './utils/assets-transform'

/** Bundles of remote descriptions on the page, by export name */
const loaded = new Map<string, IPublicTypeRemoteComponentDescription>()

/** The component descriptions a remote bundle has put on `window`. */
async function loadRemote(
  remote: IPublicTypeRemoteComponentDescription,
): Promise<any[]> {
  const { exportName, url, npm } = remote
  if (!url || !exportName) return []
  const version = npm?.version
  if (!version || loaded.get(exportName)?.npm?.version !== version)
    await new AssetLoader().load(url)
  loaded.set(exportName, remote)

  const result: any[] = []
  const collect = (value: any, path: string[]) => {
    if (Array.isArray(value)) {
      value.forEach((item, i) => collect(item, [...path, String(i)]))
      return
    }
    if (!value?.components) return
    const [exportName, ...sub] = path
    const extra = exportName
      ? {
          destructuring: true,
          exportName,
          subName: sub.join('.') || undefined,
        }
      : {}
    for (const component of [value.components].flat())
      result.push({ npm: { ...npm, ...extra }, ...component })
  }
  collect((window as any)[exportName], [])
  return result
}

/** The assets of an engine: the packages and the components of its materials. */
export class Assets {
  private readonly current = shallowRef<IPublicTypeAssetsJson>()

  private listeners = new Set<() => void>()

  get value(): IPublicTypeAssetsJson | undefined {
    return this.current.value
  }

  /** Sets the assets, after loading the remote component descriptions. */
  async set(assets: IPublicTypeAssetsJson): Promise<void> {
    const components = (assets.components ?? []).filter(Boolean) as any[]
    const isRemote = (item: any) => item.exportName && item.url
    const remote = components.filter(isRemote)
    assets.components = components.filter((item) => !isRemote(item))
    if (remote.length > 0) {
      const parts = await Promise.all(remote.map(loadRemote))
      assets.components = assets.components.concat(...parts)
    }
    this.current.value = assetsTransform(assets)
    for (const listener of [...this.listeners]) listener()
  }

  /** Calls `listener` after each `set`. */
  onChange(listener: () => void): () => void {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }
}
