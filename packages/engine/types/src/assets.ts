export enum AssetLevel {
  // environment libraries, e.g. react, react-dom
  Environment = 1,
  // base libraries, e.g. lodash deep fusion antd
  Library = 2,
  // theme
  Theme = 3,
  // runtime
  Runtime = 4,
  // business components
  Components = 5,
  // app & pages
  App = 6,
}

export const AssetLevels = [
  AssetLevel.Environment,
  AssetLevel.Library,
  AssetLevel.Theme,
  AssetLevel.Runtime,
  AssetLevel.Components,
  AssetLevel.App,
]

export type URL = string

export enum AssetType {
  JSUrl = 'jsUrl',
  CSSUrl = 'cssUrl',
  CSSText = 'cssText',
  JSText = 'jsText',
  Bundle = 'bundle',
}

export interface AssetItem {
  type: AssetType
  content?: string | null
  device?: string
  level?: AssetLevel
  id?: string
  scriptType?: string
}

export type AssetList = Array<Asset | undefined | null>

export type Asset = AssetList | AssetBundle | AssetItem | URL

export interface AssetBundle {
  type: AssetType.Bundle
  level?: AssetLevel
  assets?: Asset | AssetList | null
}
