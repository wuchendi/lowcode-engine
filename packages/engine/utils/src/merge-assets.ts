import type { IPublicTypeAssetsJson } from '@cdlab996/lowcode-types'

/** Adds the packages and components of `incrementalAssets` to `assets`. */
export function mergeAssets(
  assets: IPublicTypeAssetsJson,
  incrementalAssets: IPublicTypeAssetsJson,
): IPublicTypeAssetsJson {
  if (incrementalAssets.packages) {
    assets.packages = [
      ...(assets.packages || []),
      ...incrementalAssets.packages,
    ]
  }

  if (incrementalAssets.components) {
    assets.components = [
      ...(assets.components || []),
      ...incrementalAssets.components,
    ]
  }

  return assets
}
