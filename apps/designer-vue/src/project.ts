import { createProjectPlugins } from '@cdlab996/lowcode-plugin-project'
import type {
  IPublicTypeAssetsJson,
  IPublicTypeRootSchema,
} from '@cdlab996/lowcode-types'
import assetsVue2 from '@/assets/assets-vue2.json'
import assetsVue3 from '@/assets/assets-vue3.json'
import sampleMessages from '@/assets/i18n.json'
import schemaVue2 from '@/assets/schema-vue2.json'
import schemaVue3 from '@/assets/schema-vue3.json'
import { vueVersion } from '@/version'

/** Pages, blocks, materials, storage and the top bar actions of the project. */
export const projectPlugins = createProjectPlugins({
  runtime: vueVersion === 2 ? 'vue2' : 'vue3',
  assets: (vueVersion === 2
    ? assetsVue2
    : assetsVue3) as unknown as IPublicTypeAssetsJson,
  sample: {
    roots: [
      (vueVersion === 2 ? schemaVue2 : schemaVue3) as IPublicTypeRootSchema,
    ],
    i18n: sampleMessages,
  },
  logo: {
    src: 'https://img.alicdn.com/imgextra/i4/O1CN013w2bmQ25WAIha4Hx9_!!6000000007533-55-tps-137-26.svg',
    href: 'https://lowcode-engine.cn',
  },
  previewQuery: { vue: String(vueVersion) },
})
