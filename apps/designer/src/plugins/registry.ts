import { plugins } from '@cdlab996/lowcode-engine'
import EngineExt from '@cdlab996/lowcode-engine-ext-vue'

/**
 * More plugins can be found here
 *
 * https://github.com/cdLab996/lowcode-engine-demo-vue?tab=readme-ov-file#-credits
 */

import CodeEditor from '@cdlab996/lowcode-plugin-code-editor'
import CodeGenerator from '@cdlab996/lowcode-plugin-code-generator'
// The pane of the 2.x plugin: registered here with our titles
import ComponentsPane from '@cdlab996/lowcode-plugin-components-pane'
import DataSourcePanePlugin from '@cdlab996/lowcode-plugin-datasource-pane'
import DirectiveLoading from '@cdlab996/lowcode-plugin-directive-loading'
import Inject from '@cdlab996/lowcode-plugin-inject'
import ManualPlugin from '@cdlab996/lowcode-plugin-manual'
import SchemaPlugin from '@cdlab996/lowcode-plugin-schema'
import PluginSetDocUrlProp from '@cdlab996/lowcode-plugin-set-doc-url'
import SetRefPropPlugin from '@cdlab996/lowcode-plugin-set-ref-prop'
import SimulatorResizer from '@cdlab996/lowcode-plugin-simulator-select'
import UndoRedoPlugin from '@cdlab996/lowcode-plugin-undo-redo'
import ZhEnPlugin from '@cdlab996/lowcode-plugin-zh-en'
import { projectPlugins } from '@/project'
import { isVue, runtime } from '@/runtime'
import RuntimeSwitch from './runtime-switch'

export default async function registerPlugins() {
  // Inject：支持调试功能
  await plugins.register(Inject)

  // 高级设置面板中设置 ref-id（实现：https://lowcode-engine.cn/site/docs/api/material#%E7%A4%BA%E4%BE%8B-8）
  await plugins.register(SetRefPropPlugin)

  // 高级面板中设置 v-loading 指令
  if (isVue) await plugins.register(DirectiveLoading)

  // 支持给每个组件注入 docUrl
  await plugins.register(PluginSetDocUrlProp)

  // 加载默认的资产包、schema
  await plugins.register(projectPlugins.init)

  // logo、运行时切换
  if (projectPlugins.logo) await plugins.register(projectPlugins.logo)
  await plugins.register(RuntimeSwitch)

  await plugins.register(ComponentsPane)

  // 页面管理：新建、切换、删除页面
  await plugins.register(projectPlugins.pages)

  // 组件文档注册为低代码组件
  await plugins.register(projectPlugins.lowCodeComponents)

  // 区块：保存节点树，再从面板插入
  await plugins.register(projectPlugins.blocks)

  // 物料：按 assets.json 地址加载物料
  await plugins.register(projectPlugins.materials)

  // 注册数据源面板
  await plugins.register(DataSourcePanePlugin)

  // 注册源码面板
  await plugins.register(CodeEditor, { framework: runtime })

  // 注册 Schema 面板
  await plugins.register(SchemaPlugin)

  // 注册 使用手册
  await plugins.register(ManualPlugin, {
    href: isVue
      ? 'https://wcd.pages.dev/posts/lowcode-engine-vue-guide/'
      : 'https://lowcode-engine.cn/site/docs/guide/quickStart/intro',
  })

  // 画布切换
  await plugins.register(SimulatorResizer)

  // 注册回退/前进
  await plugins.register(UndoRedoPlugin)

  // 出码：生成 Vue 项目
  if (isVue) {
    await plugins.register(CodeGenerator, { vue: runtime === 'vue2' ? 2 : 3 })
  }

  // 中英文切换
  await plugins.register(ZhEnPlugin)

  // 画布语言切换（项目多语言文案）
  await plugins.register(projectPlugins.canvasLocale)

  // 注册操作按钮（保存、导出、导入、重置、预览）
  await plugins.register(projectPlugins.actions)

  // 注册 Setter
  await plugins.register(EngineExt.plugin)
}
