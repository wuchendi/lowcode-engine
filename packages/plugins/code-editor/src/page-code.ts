import { isString } from '@cdlab996/lowcode-protocol'
import type { Material, RootSchema } from '@cdlab996/lowcode-types'
import { generate } from 'short-uuid'
import type { BlockCode, Framework } from './frameworks'

/** The source of a page, or the code it starts with. */
export function pageCode(framework: Framework, root: RootSchema) {
  const originCode = root.meta?.originCode
  return isString(originCode) ? originCode : framework.initialCode(root)
}

function getLibraryMap(
  material: Pick<Material, 'getAssets'>,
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
  material: Pick<Material, 'getAssets'>,
  root: RootSchema,
  code: string,
): RootSchema {
  const {
    state: _state,
    methods: _methods,
    lifeCycles: _lifeCycles,
    computed: oldComputed,
    watch: oldWatch,
    ...rest
  } = root
  const transformed: RootSchema = { ...rest }
  const { state, methods, lifeCycles, computed, watch, meta } =
    framework.transform(
      transformed.id || (transformed.id = generate()),
      code,
      getLibraryMap(material, framework),
    )

  if (Object.keys(state).length > 0) transformed.state = state
  if (Object.keys(methods).length > 0) transformed.methods = methods
  if (Object.keys(lifeCycles).length > 0) transformed.lifeCycles = lifeCycles
  // The source of a framework without them leaves those of the schema
  const values = computed ?? oldComputed
  const watchers = watch ?? oldWatch
  if (Object.keys(values ?? {}).length > 0) transformed.computed = values
  if (watchers?.length) transformed.watch = watchers

  transformed.meta = { ...transformed.meta, ...meta, originCode: code }
  return transformed
}

/**
 * A copy of the page with the code of a block added to its source. Throws an
 * `Error` with a message for the user when the source cannot be extended.
 */
export function insertBlockCode(
  framework: Framework,
  material: Pick<Material, 'getAssets'>,
  root: RootSchema,
  name: string,
  block: BlockCode,
): RootSchema {
  const code = framework.insertBlock(pageCode(framework, root), name, block)
  return withPageCode(framework, material, root, code)
}
