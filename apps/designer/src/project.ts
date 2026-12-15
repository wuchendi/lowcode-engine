import { getLocale } from '@cdlab996/lowcode-engine'
import CodeEditor, {
  getFramework,
  insertBlockCode,
} from '@cdlab996/lowcode-plugin-code-editor'
import { createProjectPlugins } from '@cdlab996/lowcode-plugin-project'
import type { IPublicTypeAssetsJson } from '@cdlab996/lowcode-types'
import assetsReact from '@/assets/assets-react.json'
import assetsVue2 from '@/assets/assets-vue2.json'
import assetsVue3 from '@/assets/assets-vue3.json'
import { withBaseElements } from '@/assets/base-elements'
import sampleMessages from '@/assets/i18n.json'
import logo from '@/assets/logo.svg'
import { PRESET_LIBRARIES, presetBlocks } from '@/blocks/presets'
import { runtime } from '@/runtime'
import { sampleRoots } from '@/sample'

const ASSETS = { react: assetsReact, vue2: assetsVue2, vue3: assetsVue3 }

/** Pages, blocks, materials, storage and the top bar actions of the project. */
export const projectPlugins = createProjectPlugins({
  runtime,
  assets: withBaseElements(ASSETS[runtime] as unknown as IPublicTypeAssetsJson),
  sample: { roots: sampleRoots(runtime), i18n: sampleMessages },
  blocks: {
    library: PRESET_LIBRARIES[runtime],
    presets: presetBlocks(runtime, () =>
      getLocale() === 'en-US' ? 'en-US' : 'zh-CN',
    ),
    insertCode: ({ material }, root, name, code) =>
      insertBlockCode(getFramework(runtime), material, root, name, code),
    unsavedCode: ({ plugins }) => plugins.get(CodeEditor)?.unsavedCode(),
  },
  logo: { src: logo },
  previewQuery: { runtime },
})
