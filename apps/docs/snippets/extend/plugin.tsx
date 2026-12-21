import {
  createEngine,
  definePlugin,
  observer,
  useEngine,
} from '@cdlab996/lowcode-engine'
import { TransformStage } from '@cdlab996/lowcode-types'

// #region minimal
const Hello = definePlugin({
  name: 'hello',
  setup(ctx) {
    ctx.logger.info('设计器启动了')
  },
})
// #endregion minimal

// #region options
interface AutoSaveOptions {
  save(schema: object): Promise<void>
  interval?: number
}

const AutoSave = definePlugin({
  name: 'autoSave',
  setup(ctx, { save, interval = 10_000 }: AutoSaveOptions) {
    const run = () => save(ctx.project.exportSchema(TransformStage.Save))
    const timer = setInterval(run, interval)
    ctx.onDispose(() => clearInterval(timer))
    // 返回值给别的插件用
    return { saveNow: run }
  },
})
// #endregion options

// #region dependency
const SaveButton = definePlugin({
  name: 'saveButton',
  dependencies: ['autoSave'],
  setup({ workbench, plugins }) {
    workbench.add({
      type: 'widget',
      area: 'top',
      align: 'right',
      name: 'saveButton',
      title: '保存',
      onClick: () => plugins.get(AutoSave)?.saveNow(),
    })
  },
})
// #endregion dependency

// #region observer
const SelectedNames = observer(() => {
  const { project } = useEngine()
  const nodes = project.currentDocument?.selection.getNodes() ?? []
  return <span>{nodes.map((node) => node.componentName).join('、')}</span>
})
// #endregion observer

const container = document.getElementById('app')!
const save = async (schema: object) => console.log(schema)

// #region use
const engine = createEngine({
  container,
  config: { simulatorUrl: ['/runtime/simulator.js'] },
  plugins: [Hello, AutoSave.with({ save }), SaveButton],
})
// #endregion use

void engine.start().then(() => console.log(SelectedNames))
