/// <reference path="./raw.d.ts" />
// Inlined at build time (`?raw`, see tsdown.config.ts): the data source core
// as the protocol package builds it on its own (no imports), not its
// sources, which the `source` export condition would resolve to.
import dataSource from '../../../protocol/dist/data-source.mjs?raw'
import pageContext from './lowcode/index.js?raw'
import reactPageContext from './react/lowcode/index.js?raw'

/** `src/lowcode` of generated Vue projects, apart from `project.js`. */
export const runtimeFiles = {
  'src/lowcode/index.js': pageContext,
  'src/lowcode/data-source.js': dataSource,
}

/** `src/lowcode` of generated React projects, apart from `project.js`. */
export const reactRuntimeFiles = {
  'src/lowcode/index.js': reactPageContext,
  'src/lowcode/data-source.js': dataSource,
}
