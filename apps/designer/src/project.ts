import { createProjectPlugins } from '@cdlab996/lowcode-plugin-project'
import type {
  IPublicTypeAssetsJson,
  IPublicTypeRootSchema,
} from '@cdlab996/lowcode-types'
import assetsReact from '@/assets/assets-react.json'
import assetsVue2 from '@/assets/assets-vue2.json'
import assetsVue3 from '@/assets/assets-vue3.json'
import messagesReact from '@/assets/i18n-react.json'
import messagesVue from '@/assets/i18n-vue.json'
import schemaReact from '@/assets/schema-react.json'
import schemaReactAbout from '@/assets/schema-react-about.json'
import schemaVue2 from '@/assets/schema-vue2.json'
import schemaVue3 from '@/assets/schema-vue3.json'
import { runtime } from '@/runtime'

const samples = {
  vue2: { assets: assetsVue2, roots: [schemaVue2], i18n: messagesVue },
  vue3: { assets: assetsVue3, roots: [schemaVue3], i18n: messagesVue },
  react: {
    assets: assetsReact,
    roots: [schemaReact, schemaReactAbout],
    i18n: messagesReact,
  },
}
const sample = samples[runtime]

/** Pages, blocks, materials, storage and the top bar actions of the project. */
export const projectPlugins = createProjectPlugins({
  runtime,
  assets: sample.assets as unknown as IPublicTypeAssetsJson,
  sample: {
    roots: sample.roots as IPublicTypeRootSchema[],
    i18n: sample.i18n,
  },
  logo: {
    src: 'https://img.alicdn.com/imgextra/i4/O1CN013w2bmQ25WAIha4Hx9_!!6000000007533-55-tps-137-26.svg',
    href: 'https://lowcode-engine.cn',
  },
  previewQuery: { runtime },
})
