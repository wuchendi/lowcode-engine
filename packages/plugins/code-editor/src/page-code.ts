import type {
  IPublicApiMaterial,
  IPublicTypeRootSchema,
} from '@cdlab996/lowcode-types'
import { generate } from 'short-uuid'
import type { BlockCode, Framework } from './frameworks'
import { isString } from './utils'

/** The source of a page, or the code it starts with. */
export function pageCode(framework: Framework, root: IPublicTypeRootSchema) {
  const originCode = root.meta?.originCode
  return isString(originCode) ? originCode : framework.initialCode(root)
}

function getLibraryMap(
  material: Pick<IPublicApiMaterial, 'getAssets'>,
  framework: Framework,
) {
  const packages = material.getAssets()?.packages ?? []
  const packageMap: Record<string, string> = { ...framework.globals }
  packages.forEach(({ package: _pkg, library }) => {
    if (_pkg) {
      packageMap[_pkg] = library
    }
  })
  return packageMap
}

/** A copy of the page with `code` as its source, and what that compiles to. */
export function withPageCode(
  framework: Framework,
  material: Pick<IPublicApiMaterial, 'getAssets'>,
  root: IPublicTypeRootSchema,
  code: string,
): IPublicTypeRootSchema {
  const {
    state: _state,
    methods: _methods,
    lifeCycles: _lifeCycles,
    ...rest
  } = root
  const transformed: IPublicTypeRootSchema = { ...rest }
  const { state, methods, lifeCycles, meta } = framework.transform(
    transformed.id || (transformed.id = generate()),
    code,
    getLibraryMap(material, framework),
  )

  if (Object.keys(state).length > 0) transformed.state = state
  if (Object.keys(methods).length > 0) transformed.methods = methods
  if (Object.keys(lifeCycles).length > 0) transformed.lifeCycles = lifeCycles

  transformed.meta = { ...transformed.meta, ...meta, originCode: code }
  return transformed
}

/**
 * A copy of the page with the code of a block added to its source. Throws an
 * `Error` with a message for the user when the source cannot be extended.
 */
export function insertBlockCode(
  framework: Framework,
  material: Pick<IPublicApiMaterial, 'getAssets'>,
  root: IPublicTypeRootSchema,
  name: string,
  block: BlockCode,
): IPublicTypeRootSchema {
  const code = framework.insertBlock(pageCode(framework, root), name, block)
  return withPageCode(framework, material, root, code)
}
