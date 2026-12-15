import { Designer, DesignerToken } from '@cdlab996/lowcode-designer'
import {
  Skeleton as InnerSkeleton,
  SkeletonToken,
} from '@cdlab996/lowcode-editor-skeleton'
import type { ILowCodePluginContextPrivate } from '@cdlab996/lowcode-engine-core'
import {
  CommandToken,
  ConfigToken,
  createServices,
  Event,
  EventsToken,
  HotkeyToken,
  LowCodePluginManager,
  PluginContextToken,
  PluginsToken,
  SettersToken,
  TransactionsToken,
} from '@cdlab996/lowcode-engine-core'
import type { Container } from '@cdlab996/lowcode-shared'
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
import type {
  IPublicModelPluginContext,
  IPublicTypePluginMeta,
} from '@cdlab996/lowcode-types'
import { shellModelFactory } from './modules/shell-model-factory'

type Apis = Omit<IPublicModelPluginContext, 'preference' | 'pluginEvent'>

/** The APIs every plugin shares */
const SharedApisToken = createToken<ReturnType<typeof sharedApis>>('apis')

function sharedApis(services: Container) {
  const designer = services.get(DesignerToken)
  return {
    project: new Project(designer.project),
    material: new Material(designer),
    canvas: new Canvas(designer),
    setters: new Setters(services.get(SettersToken)),
    hotkey: new Hotkey(services.get(HotkeyToken)),
    config: new Config(services.get(ConfigToken)),
    common: new Common(services.get(TransactionsToken)),
    commonUI: new CommonUI(services),
    plugins: new Plugins(services.get(PluginsToken)).toProxy(),
  }
}

/** Puts the APIs on `target`, those of one plugin under its name and scope. */
function assignApis(
  services: Container,
  target: object,
  name?: string,
  meta?: IPublicTypePluginMeta,
): Apis {
  const apis = Object.assign(target, services.get(SharedApisToken), {
    skeleton: new Skeleton(services.get(SkeletonToken), name ?? 'any'),
    event: new Event(services.get(EventsToken), {
      prefix: meta?.eventPrefix || 'common',
    }),
    logger: new Logger({
      level: 'warn',
      bizName: name ? `plugin:${name}` : 'common',
    }),
  })
  // A batch of commands runs in a transaction of the context
  const context = apis as unknown as IPublicModelPluginContext
  return Object.assign(apis, {
    command: new Command(services.get(CommandToken), context, {
      commandScope: meta?.commandScope,
    }),
  })
}

/** The services of one engine. */
export function createEngineServices(): Container {
  const services = createServices()
  services.provide(
    DesignerToken,
    () => new Designer({ services, shellModelFactory }),
  )
  services.provide(SkeletonToken, () => new InnerSkeleton(services))
  services.provide(
    PluginsToken,
    () =>
      new LowCodePluginManager(services.get(ConfigToken), {
        assembleApis: (
          context: ILowCodePluginContextPrivate,
          name: string,
          meta: IPublicTypePluginMeta,
        ) => {
          assignApis(services, context, name, meta)
        },
      }),
  )
  services.provide(SharedApisToken, sharedApis)
  services.provide(
    PluginContextToken,
    () => assignApis(services, {}) as IPublicModelPluginContext,
  )
  return services
}
