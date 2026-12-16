import { DesignerToken } from '@cdlab996/lowcode-designer'
import {
  definePlugin,
  HotkeyToken,
  PluginsToken,
} from '@cdlab996/lowcode-engine-core'
import type { Container } from '@cdlab996/lowcode-shared'
import type { IPublicModelPluginContext } from '@cdlab996/lowcode-types'
import { IPublicEnumTransformStage } from '@cdlab996/lowcode-types'
import { createEngineServices } from '../src/services'

type Context = IPublicModelPluginContext

/**
 * What a plugin registers through its context, and a probe that reads the
 * effect through the context of another one.
 */
interface Registration {
  register(ctx: Context): unknown
  /** What there is to see of it; the same before and after the plugin. */
  probe(ctx: Context, services: Container): unknown
}

const actionNames = (ctx: Context) =>
  ctx.material
    .getComponentMeta('Probe')!
    .availableActions.map(({ name, important }) => [name, important])

const meta = (ctx: Context) => {
  const current = ctx.material.getComponentMeta('Probe')!
  current.refreshMetadata()
  return current.getMetadata().title
}

const menu = (_: Context, services: Container) => {
  const { contextMenuActions } = services.get(DesignerToken)
  return contextMenuActions
    .adjustLayout(contextMenuActions.actions)
    .map(({ name }) => name)
}

/** Calls of the listener `register` gave, for what only calls listeners. */
let calls = 0
const listener = () => {
  calls++
}
const callsOf = (fire: (ctx: Context) => void) => (ctx: Context) => {
  calls = 0
  fire(ctx)
  return calls
}

const registrations: Record<string, Registration> = {
  'setters.register': {
    register: ({ setters }) =>
      setters.register({ name: 'ProbeSetter', component: () => null }),
    probe: ({ setters }) => [
      setters.get('ProbeSetter'),
      setters.getAll().length,
    ],
  },
  'setters.register over another one': {
    register: ({ setters }) =>
      setters.register([
        { name: 'OwnSetter', component: () => null, title: 'other' },
      ]),
    probe: ({ setters }) => setters.get('OwnSetter')?.title,
  },
  'material.registerMetadataTransducer': {
    register: ({ material }) =>
      material.registerMetadataTransducer((metadata) => ({
        ...metadata,
        title: 'transduced',
      })),
    probe: meta,
  },
  'material.addBuiltinComponentAction': {
    register: ({ material }) =>
      material.addBuiltinComponentAction({
        name: 'probe',
        content: { title: 'probe' },
      }),
    probe: actionNames,
  },
  'material.removeBuiltinComponentAction': {
    register: ({ material }) => material.removeBuiltinComponentAction('hide'),
    probe: actionNames,
  },
  'material.modifyBuiltinComponentAction': {
    register: ({ material }) =>
      material.modifyBuiltinComponentAction('hide', (action) => {
        action.important = false
      }),
    probe: actionNames,
  },
  'material.addContextMenuOption': {
    register: ({ material }) =>
      material.addContextMenuOption({ name: 'probe', title: 'probe' }),
    probe: menu,
  },
  'material.removeContextMenuOption': {
    register: ({ material }) => material.removeContextMenuOption('own'),
    probe: menu,
  },
  'material.adjustContextMenuLayout': {
    register: ({ material }) => material.adjustContextMenuLayout(() => []),
    probe: menu,
  },
  'material.onChangeAssets': {
    register: ({ material }) => material.onChangeAssets(listener),
    probe: callsOf(({ material }) => {
      void material.setAssets({ version: '1', packages: [], components: [] })
    }),
  },
  'project.addPropsTransducer': {
    register: ({ project }) =>
      project.addPropsTransducer(
        (props) => ({ ...props, probe: true }),
        IPublicEnumTransformStage.Save,
      ),
    probe: ({ project }) =>
      project.currentDocument!.root!.exportSchema(
        IPublicEnumTransformStage.Save,
      ).props,
  },
  'project.onChangeDocument': {
    register: ({ project }) => project.onChangeDocument(listener),
    probe: callsOf(({ project }) => {
      const before = project.currentDocument!
      project.openDocument(
        project.createDocument({ componentName: 'Page' })!.id,
      )
      project.openDocument(before.id)
    }),
  },
  'project.onRemoveDocument': {
    register: ({ project }) => project.onRemoveDocument(listener),
    probe: callsOf(({ project }) =>
      project.removeDocument(
        project.createDocument({ componentName: 'Page' })!,
      ),
    ),
  },
  'config.onGot': {
    register: ({ config }) => config.onGot('probe', listener),
    probe: callsOf(({ config }) => config.set('probe', {})),
  },
  'command.registerCommand': {
    register: ({ command }) =>
      command.registerCommand({ name: 'probe', handler() {} }),
    probe: ({ command }) => command.listCommands().map(({ name }) => name),
  },
  'events.on': {
    register: ({ events }) => events.on('codeEditor:showFunction', listener),
    probe: callsOf(({ events }) =>
      events.emit('codeEditor:showFunction', { functionName: '' }),
    ),
  },
  'hotkey.bind': {
    register: ({ hotkey }) => hotkey.bind('ctrl+p', listener),
    probe: (_, services) => services.get(HotkeyToken).callBacks.p?.length ?? 0,
  },
  'workbench.add': {
    register: ({ workbench }) =>
      workbench.add({ type: 'widget', name: 'probe', area: 'top' }),
    probe: ({ workbench }) => workbench.get('probe')?.visible,
  },
  'workbench.get, onChangeVisible': {
    register: ({ workbench }) =>
      workbench.get('own')!.onChangeVisible(listener),
    probe: callsOf(({ workbench }) => workbench.get('own')!.toggle()),
  },
  'canvas.onReady': {
    register: ({ canvas }) => canvas.onReady(listener),
    probe: (_, services) => {
      calls = 0
      services.get(DesignerToken).project.setRendererReady({} as never)
      return calls
    },
  },
}

const plugin = (name: string, register: (ctx: Context) => unknown) =>
  definePlugin({
    name,
    setup(ctx) {
      register(ctx)
    },
  })

describe('a plugin that is removed takes along what it registered with', () => {
  it.each(Object.entries(registrations))('%s', async (_, item) => {
    const services = createEngineServices()
    const plugins = services.get(PluginsToken)
    await plugins.start()
    let observer!: Context
    await plugins.register(
      plugin('observer', (ctx) => {
        observer = ctx
        ctx.setters.register({
          name: 'OwnSetter',
          component: () => null,
          title: 'own',
        })
        ctx.material.addContextMenuOption({ name: 'own', title: 'own' })
        ctx.workbench.add({ type: 'widget', name: 'own', area: 'top' })
      }),
    )
    await observer.material.setAssets({
      version: '1',
      packages: [],
      components: [{ componentName: 'Probe', title: 'Probe' }],
    } as never)
    observer.project.openDocument({ componentName: 'Page' })

    const before = item.probe(observer, services)
    await plugins.register(plugin('probe', item.register))
    expect(item.probe(observer, services)).not.toEqual(before)
    plugins.delete('probe')
    expect(item.probe(observer, services)).toEqual(before)
    await services.dispose()
  })
})
