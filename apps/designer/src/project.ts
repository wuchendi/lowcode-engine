import { createProjectPlugins } from '@cdlab996/lowcode-plugin-project'
import type { IPublicTypeAssetsJson } from '@cdlab996/lowcode-types'
import assetsReact from '@/assets/assets-react.json'
import assetsVue2 from '@/assets/assets-vue2.json'
import assetsVue3 from '@/assets/assets-vue3.json'
import sampleMessages from '@/assets/i18n.json'
import { runtime } from '@/runtime'
import { sampleRoots } from '@/sample'

const ASSETS = { react: assetsReact, vue2: assetsVue2, vue3: assetsVue3 }

/** Pages, blocks, materials, storage and the top bar actions of the project. */
export const projectPlugins = createProjectPlugins({
  runtime,
  assets: ASSETS[runtime] as unknown as IPublicTypeAssetsJson,
  sample: { roots: sampleRoots(runtime), i18n: sampleMessages },
  logo: {
    src: 'https://img.alicdn.com/imgextra/i4/O1CN013w2bmQ25WAIha4Hx9_!!6000000007533-55-tps-137-26.svg',
    href: 'https://lowcode-engine.cn',
  },
  previewQuery: { runtime },
})
