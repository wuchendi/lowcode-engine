import { plugins } from '@cdlab996/lowcode-engine'
import ComponentsPane from '@cdlab996/lowcode-plugin-components-pane'
import DataSourcePane from '@cdlab996/lowcode-plugin-datasource-pane'
import ManualPlugin from '@cdlab996/lowcode-plugin-manual'
import SchemaPlugin from '@cdlab996/lowcode-plugin-schema'
import SetRefPropPlugin from '@cdlab996/lowcode-plugin-set-ref-prop'
import SimulatorResizer from '@cdlab996/lowcode-plugin-simulator-select'
import UndoRedoPlugin from '@cdlab996/lowcode-plugin-undo-redo'
import ZhEnPlugin from '@cdlab996/lowcode-plugin-zh-en'
import actions from './actions'
import editorInit from './init'
import setterRegistry from './setters'

export default async function registerPlugins() {
  await plugins.register(editorInit)
  await plugins.register(setterRegistry)
  await plugins.register(ComponentsPane)
  await plugins.register(DataSourcePane)
  await plugins.register(SchemaPlugin)
  await plugins.register(SetRefPropPlugin)
  await plugins.register(SimulatorResizer)
  await plugins.register(UndoRedoPlugin)
  await plugins.register(ZhEnPlugin)
  await plugins.register(ManualPlugin, {
    href: 'https://lowcode-engine.cn/site/docs/guide/quickStart/intro',
  })
  await plugins.register(actions)
}
