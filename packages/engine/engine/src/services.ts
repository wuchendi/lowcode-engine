import { Designer, DesignerToken } from '@cdlab996/lowcode-designer'
import {
  CommandToken,
  ConfigToken,
  createServices,
  EventsToken,
  HotkeyToken,
  PluginContextToken,
  PluginEvents,
  PluginManager,
  PluginsToken,
  SettersToken,
} from '@cdlab996/lowcode-engine-core'
import type { Container, Disposables } from '@cdlab996/lowcode-shared'
import {
  Canvas,
  Command,
  Config,
  Hotkey,
  Logger,
  Material,
  Plugins,
  Project,
  Setters,
  Workbench,
} from '@cdlab996/lowcode-shell'
import type { IPublicModelPluginContext } from '@cdlab996/lowcode-types'
import {
  Workbench as InnerWorkbench,
  WorkbenchToken,
} from '@cdlab996/lowcode-workbench'
import { shellModelFactory } from './shell-model-factory'

type Apis = Omit<IPublicModelPluginContext, 'onDispose'>

/**
 * The APIs, those of the plugin `name` if given; what is registered through
 * them is released with `disposables`.
 */
function createApis(
  services: Container,
  name?: string,
  disposables?: Disposables,
): Apis {
  const designer = services.get(DesignerToken)
  return {
    plugins: new Plugins(services.get(PluginsToken)),
    project: new Project(designer.project, disposables),
    material: new Material(designer, disposables),
    setters: new Setters(services.get(SettersToken), disposables),
    config: new Config(services.get(ConfigToken), disposables),
    workbench: new Workbench(services.get(WorkbenchToken), disposables),
    canvas: new Canvas(designer, disposables),
    events: new PluginEvents(services.get(EventsToken), disposables),
    hotkey: new Hotkey(services.get(HotkeyToken), disposables),
    logger: new Logger({
      level: 'warn',
      bizName: name ? `plugin:${name}` : 'common',
    }),
    command: new Command(
      services.get(CommandToken),
      { commandScope: name },
      disposables,
    ),
  }
}

/** The services of one engine, `id` as in `createServices`. */
export function createEngineServices(id?: string): Container {
  const services = createServices(id)
  services.provide(
    DesignerToken,
    () => new Designer({ services, shellModelFactory }),
  )
  services.provide(WorkbenchToken, () => new InnerWorkbench(services))
  services.provide(
    PluginsToken,
    () =>
      new PluginManager((name, disposables) =>
        Object.assign(createApis(services, name, disposables), {
          onDispose(release: () => void) {
            disposables.add(release)
          },
        }),
      ),
  )
  services.provide(
    PluginContextToken,
    () => createApis(services) as IPublicModelPluginContext,
  )
  return services
}
