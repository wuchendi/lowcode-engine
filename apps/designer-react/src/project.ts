import { createProjectPlugins } from '@cdlab996/lowcode-plugin-project'
import type {
  IPublicTypeAssetsJson,
  IPublicTypeRootSchema,
} from '@cdlab996/lowcode-types'
import assets from './assets/assets.json'
import sampleMessages from './assets/i18n.json'
import home from './assets/schema.json'
import about from './assets/schema-about.json'

/** Pages, blocks, materials, storage and the top bar actions of the project. */
export const projectPlugins = createProjectPlugins({
  runtime: 'react',
  assets: assets as unknown as IPublicTypeAssetsJson,
  sample: {
    roots: [home, about] as IPublicTypeRootSchema[],
    i18n: sampleMessages,
  },
  logo: {
    src: 'https://img.alicdn.com/imgextra/i4/O1CN013w2bmQ25WAIha4Hx9_!!6000000007533-55-tps-137-26.svg',
    href: 'https://lowcode-engine.cn',
  },
})
