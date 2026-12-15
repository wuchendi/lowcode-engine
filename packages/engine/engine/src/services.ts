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
  TransactionsToken,
} from '@cdlab996/lowcode-engine-core'
import type { Container, Disposables } from '@cdlab996/lowcode-shared'
import { createToken } from '@cdlab996/lowcode-shared'
import {
  Canvas,
  Command,
  Common,
  CommonUI,
  Config,
  Hotkey,
  Logger,
  Material,
  Plugins,
  Project,
  Setters,
  Skeleton,
} from '@cdlab996/lowcode-shell'
import type { IPublicModelPluginContext } from '@cdlab996/lowcode-types'
import {
  Skeleton as InnerSkeleton,
  SkeletonToken,
} from '@cdlab996/lowcode-workbench'
import { shellModelFactory } from './shell-model-factory'

type Apis = Omit<IPublicModelPluginContext, 'onDispose'>

/** The APIs every plugin shares: nothing is registered through them */
const SharedApisToken = createToken<ReturnType<typeof sharedApis>>('apis')

function sharedApis(services: Container) {
  return {
    canvas: new Canvas(services.get(DesignerToken)),
    common: new Common(services.get(TransactionsToken)),
    commonUI: new CommonUI(services),
    plugins: new Plugins(services.get(PluginsToken)),
  }
}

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
  const apis = {
    ...services.get(SharedApisToken),
    project: new Project(designer.project, disposables),
    material: new Material(designer, disposables),
    setters: new Setters(services.get(SettersToken), disposables),
    config: new Config(services.get(ConfigToken), disposables),
    skeleton: new Skeleton(
      services.get(SkeletonToken),
      name ?? 'any',
      disposables,
    ),
    events: new PluginEvents(services.get(EventsToken), disposables),
    hotkey: new Hotkey(services.get(HotkeyToken), disposables),
    logger: new Logger({
      level: 'warn',
      bizName: name ? `plugin:${name}` : 'common',
    }),
  }
  // A batch of commands runs in a transaction of the context
  const context = apis as unknown as IPublicModelPluginContext
  return Object.assign(apis, {
    command: new Command(
      services.get(CommandToken),
      context,
      { commandScope: name },
      disposables,
    ),
  })
}

/** The services of one engine, `id` as in `createServices`. */
export function createEngineServices(id?: string): Container {
  const services = createServices(id)
  services.provide(
    DesignerToken,
    () => new Designer({ services, shellModelFactory }),
  )
  services.provide(SkeletonToken, () => new InnerSkeleton(services))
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
  services.provide(SharedApisToken, sharedApis)
  services.provide(
    PluginContextToken,
    () => createApis(services) as IPublicModelPluginContext,
  )
  return services
}
