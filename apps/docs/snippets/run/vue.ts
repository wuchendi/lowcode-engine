import {
  buildComponents,
  getAdapter,
  Renderer,
} from '@cdlab996/lowcode-vue3/runtime'
import { componentsMap, libraryMap, page } from './project'

const components = buildComponents(libraryMap, componentsMap)

getAdapter().mount(
  Renderer,
  { schema: page, components, app: { locale: () => 'zh-CN' } },
  document.getElementById('app')!,
)
