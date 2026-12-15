import type { INode, ISettingField } from '@cdlab996/lowcode-designer'
import { Designer } from '@cdlab996/lowcode-designer'
import type { ISkeleton } from '@cdlab996/lowcode-editor-skeleton'
import { SkeletonEvents } from '@cdlab996/lowcode-editor-skeleton'
import {
  createServices,
  EngineConfig,
  EventBus,
  globalLocale,
  Command as InnerCommand,
} from '@cdlab996/lowcode-engine-core'
import type { IPublicTypeRootSchema } from '@cdlab996/lowcode-types'
import { EventEmitter } from '@cdlab996/lowcode-utils'
import * as api from '../src/api'
import {
  Command,
  Common,
  Config,
  Material,
  Project,
  SimulatorHost,
  Skeleton,
} from '../src/api'
import * as model from '../src/model'
import {
  ActiveTracker,
  DocumentModel,
  DragObject,
  Dragon,
  Node,
  SettingField,
} from '../src/model'
import LocateEvent from '../src/model/locate-event'
import { nodeSymbol } from '../src/symbols'

const schema = (): IPublicTypeRootSchema => ({
  componentName: 'Page',
  id: 'page',
  props: {},
  children: [
    { componentName: 'Text', id: 'text_a', props: { text: 'a' } },
    { componentName: 'Text', id: 'text_b', props: { text: 'b' } },
  ],
})

const shellModelFactory = {
  createNode: (node: INode | null | undefined) => Node.create(node),
  createSettingField: (prop: ISettingField) => SettingField.create(prop),
}

function createDesignerEnv() {
  const services = createServices()
  const designer = new Designer({ services, shellModelFactory } as any)
  const doc = designer.project.open(schema())!
  const shellDoc = DocumentModel.create(doc)!
  return { services, designer, project: designer.project, doc, shellDoc }
}

const innerOf = (shellNode: any) => shellNode?.[nodeSymbol]

/**
 * One contract case: `subscribe` binds the listener through the shell method
 * and returns whatever the method returns; `trigger` fires the underlying
 * event once; `check` asserts the arguments of the last call.
 */
interface ListenerCase {
  subscribe(listener: (...args: any[]) => any): unknown
  trigger(): void | Promise<void>
  check?(args: any[]): void
}

type CaseFactory = () => ListenerCase

const skeletonCase =
  (
    method:
      | 'onShowPanel'
      | 'onHidePanel'
      | 'onShowWidget'
      | 'onHideWidget'
      | 'onDisableWidget'
      | 'onEnableWidget',
    event: string,
  ): CaseFactory =>
  () => {
    // A real Skeleton needs a mounted workbench; the shell only reads
    // `events` from it, so a real EventBus carries the events.
    const eventBus = new EventBus(new EventEmitter())
    const skeleton = new Skeleton(
      { events: eventBus } as unknown as ISkeleton,
      'test',
    )
    return {
      subscribe: (listener) => skeleton[method](listener),
      trigger: () => {
        eventBus.emit(event, 'name', {})
      },
      check: (args) => expect(args[0]).toBe('name'),
    }
  }

const cases: Record<string, CaseFactory> = {
  // api/project.ts
  'Project.onRemoveDocument': () => {
    const { project } = createDesignerEnv()
    const shellProject = new Project(project)
    let removedId = ''
    return {
      subscribe: (listener) => shellProject.onRemoveDocument(listener),
      trigger: () => {
        const doc = project.createDocument(schema())
        removedId = doc.id
        doc.remove()
      },
      check: (args) => expect(args[0]).toEqual({ id: removedId }),
    }
  },
  'Project.onChangeDocument': () => {
    const { project } = createDesignerEnv()
    const shellProject = new Project(project)
    let openedId = ''
    return {
      subscribe: (listener) => shellProject.onChangeDocument(listener),
      trigger: () => {
        openedId = project.open({ ...schema(), id: undefined } as any)!.id
      },
      check: (args) => {
        expect(args[0]).toBeInstanceOf(DocumentModel)
        expect(args[0].id).toBe(openedId)
      },
    }
  },
  'Project.onSimulatorHostReady': () => {
    const { project } = createDesignerEnv()
    const shellProject = new Project(project)
    const host = {} as any
    return {
      subscribe: (listener) => shellProject.onSimulatorHostReady(listener),
      trigger: () => project.mountSimulator(host),
      check: (args) => expect(args[0]).toBeInstanceOf(SimulatorHost),
    }
  },
  'Project.onSimulatorRendererReady': () => {
    const { project } = createDesignerEnv()
    const shellProject = new Project(project)
    return {
      subscribe: (listener) => shellProject.onSimulatorRendererReady(listener),
      trigger: () => project.setRendererReady({}),
      check: (args) => expect(args).toEqual([]),
    }
  },

  // api/skeleton.ts
  'Skeleton.onShowPanel': skeletonCase(
    'onShowPanel',
    SkeletonEvents.PANEL_SHOW,
  ),
  'Skeleton.onHidePanel': skeletonCase(
    'onHidePanel',
    SkeletonEvents.PANEL_HIDE,
  ),
  'Skeleton.onShowWidget': skeletonCase(
    'onShowWidget',
    SkeletonEvents.WIDGET_SHOW,
  ),
  'Skeleton.onHideWidget': skeletonCase(
    'onHideWidget',
    SkeletonEvents.WIDGET_HIDE,
  ),
  'Skeleton.onDisableWidget': skeletonCase(
    'onDisableWidget',
    SkeletonEvents.WIDGET_DISABLE,
  ),
  'Skeleton.onEnableWidget': skeletonCase(
    'onEnableWidget',
    SkeletonEvents.WIDGET_ENABLE,
  ),

  // api/command.ts
  'Command.onCommandError': () => {
    const command = new Command(new InnerCommand(), undefined, {
      commandScope: 'disposers',
    })
    const error = new Error('boom')
    command.registerCommand({
      name: 'fail',
      handler: () => {
        throw error
      },
    })
    // keeps executeCommand from rethrowing once the listener under test is disposed
    command.onCommandError(() => {})
    return {
      subscribe: (listener) => command.onCommandError(listener),
      trigger: () => command.executeCommand('disposers:fail', {}),
      check: (args) => expect(args).toEqual(['disposers:fail', error]),
    }
  },

  // api/common.tsx (Common.utils)
  'Utils.onChangeLocale': () => {
    const utils = new Common().utils
    const original = globalLocale.getLocale()
    let next = original === 'en-US' ? 'zh-CN' : 'en-US'
    let applied = ''
    onTestFinished(() => globalLocale.setLocale(original))
    return {
      subscribe: (listener) => utils.onChangeLocale(listener),
      trigger: () => {
        applied = next
        next = next === 'en-US' ? 'zh-CN' : 'en-US'
        utils.setLocale(applied)
      },
      check: (args) => expect(args[0]).toBe(applied),
    }
  },

  // api/config.ts
  'Config.onGot': () => {
    const config = new Config(new EngineConfig())
    let value = 0
    return {
      subscribe: (listener) => config.onGot('contractKey', listener),
      trigger: () => config.set('contractKey', ++value),
      check: (args) => expect(args[0]).toBe(value),
    }
  },

  // api/material.ts: two sources feed the same listener
  'Material.onChangeAssets': () => {
    const { designer } = createDesignerEnv()
    const material = new Material(designer)
    return {
      subscribe: (listener) => material.onChangeAssets(listener),
      trigger: () => material.setAssets({ version: '1', components: [] }),
    }
  },
  'Material.onChangeAssets (incremental assets)': () => {
    const { designer } = createDesignerEnv()
    const material = new Material(designer)
    return {
      subscribe: (listener) => material.onChangeAssets(listener),
      trigger: () => {
        designer.events.emit('designer.incrementalAssetsReady')
      },
    }
  },

  // model/document-model.ts
  'DocumentModel.onAddNode': () => {
    const { doc, shellDoc } = createDesignerEnv()
    let created: INode
    return {
      subscribe: (listener) => shellDoc.onAddNode(listener),
      trigger: () => {
        created = doc.createNode({ componentName: 'Text' })
      },
      check: (args) => expect(innerOf(args[0])).toBe(created),
    }
  },
  'DocumentModel.onMountNode': () => {
    const { doc, shellDoc } = createDesignerEnv()
    let mounted: INode
    return {
      subscribe: (listener) => shellDoc.onMountNode(listener),
      trigger: () => {
        mounted = doc.createNode({ componentName: 'Text' })
        doc.rootNode!.children!.insert(mounted)
      },
      check: (args) => expect(innerOf(args[0].node)).toBe(mounted),
    }
  },
  'DocumentModel.onRemoveNode': () => {
    const { doc, shellDoc } = createDesignerEnv()
    let removed: INode
    return {
      subscribe: (listener) => shellDoc.onRemoveNode(listener),
      trigger: () => {
        removed = doc.createNode({ componentName: 'Text' })
        doc.rootNode!.children!.insert(removed)
        removed.remove()
      },
      check: (args) => expect(innerOf(args[0])).toBe(removed),
    }
  },
  'DocumentModel.onChangeDetecting': () => {
    const { designer, doc, shellDoc } = createDesignerEnv()
    const ids = ['text_a', 'text_b']
    let current: INode
    return {
      subscribe: (listener) => shellDoc.onChangeDetecting(listener),
      trigger: () => {
        ids.reverse()
        current = doc.getNode(ids[0])!
        designer.detecting.capture(current)
      },
      check: (args) => expect(innerOf(args[0])).toBe(current),
    }
  },
  'DocumentModel.onChangeSelection': () => {
    const { doc, shellDoc } = createDesignerEnv()
    const ids = ['text_a', 'text_b']
    return {
      subscribe: (listener) => shellDoc.onChangeSelection(listener),
      trigger: () => {
        ids.reverse()
        doc.selection.select(ids[0])
      },
      check: (args) => expect(args[0]).toEqual([ids[0]]),
    }
  },
  'DocumentModel.onChangeNodeVisible': () => {
    const { doc, shellDoc } = createDesignerEnv()
    const node = doc.getNode('text_a')!
    let visible = true
    return {
      subscribe: (listener) => shellDoc.onChangeNodeVisible(listener),
      trigger: () => {
        visible = !visible
        node.setVisible(visible)
      },
      check: (args) => {
        expect(innerOf(args[0])).toBe(node)
        expect(args[1]).toBe(visible)
      },
    }
  },
  'DocumentModel.onChangeNodeChildren': () => {
    const { doc, shellDoc } = createDesignerEnv()
    return {
      subscribe: (listener) => shellDoc.onChangeNodeChildren(listener),
      trigger: () => {
        doc.rootNode!.children!.insert(
          doc.createNode({ componentName: 'Text' }),
        )
      },
      check: (args) => {
        expect(args[0].type).toBe('insert')
        expect(innerOf(args[0].node)).toBe(doc.rootNode)
      },
    }
  },
  'DocumentModel.onChangeNodeProp': () => {
    const { doc, shellDoc } = createDesignerEnv()
    const node = doc.getNode('text_a')!
    let value = 0
    return {
      subscribe: (listener) => shellDoc.onChangeNodeProp(listener),
      trigger: () => node.setPropValue('text', ++value),
      check: (args) => {
        expect(args[0].key).toBe('text')
        expect(args[0].newValue).toBe(value)
        expect(innerOf(args[0].node)).toBe(node)
      },
    }
  },
  'DocumentModel.onImportSchema': () => {
    const { shellDoc } = createDesignerEnv()
    let imported: IPublicTypeRootSchema
    return {
      subscribe: (listener) => shellDoc.onImportSchema(listener),
      trigger: () => {
        imported = schema()
        shellDoc.importSchema(imported)
      },
      check: (args) => expect(args[0]).toBe(imported),
    }
  },
  'DocumentModel.onFocusNodeChanged': () => {
    const { shellDoc } = createDesignerEnv()
    const focusNode = shellDoc.getNodeById('text_a')
    return {
      subscribe: (listener) => shellDoc.onFocusNodeChanged(listener),
      trigger: () => {
        shellDoc.focusNode = focusNode
      },
      check: (args) => expect(args).toEqual([shellDoc, focusNode]),
    }
  },
  'DocumentModel.onDropLocationChanged': () => {
    const { doc, shellDoc } = createDesignerEnv()
    return {
      subscribe: (listener) => shellDoc.onDropLocationChanged(listener),
      trigger: () => {
        doc.dropLocation = null
      },
      check: (args) => expect(args[0]).toBe(shellDoc),
    }
  },

  // model/selection.ts
  'Selection.onSelectionChange': () => {
    const { shellDoc } = createDesignerEnv()
    const ids = ['text_a', 'text_b']
    return {
      subscribe: (listener) => shellDoc.selection.onSelectionChange(listener),
      trigger: () => {
        ids.reverse()
        shellDoc.selection.select(ids[0])
      },
      check: (args) => expect(args[0]).toEqual([ids[0]]),
    }
  },

  // model/detecting.ts
  'Detecting.onDetectingChange': () => {
    const { doc, shellDoc } = createDesignerEnv()
    const ids = ['text_a', 'text_b']
    return {
      subscribe: (listener) => shellDoc.detecting.onDetectingChange(listener),
      trigger: () => {
        ids.reverse()
        shellDoc.detecting.capture(ids[0])
      },
      check: (args) => expect(innerOf(args[0])).toBe(doc.getNode(ids[0])),
    }
  },

  // model/history.ts
  'History.onChangeState': () => {
    const { shellDoc } = createDesignerEnv()
    return {
      subscribe: (listener) => shellDoc.history.onChangeState(listener),
      trigger: () => shellDoc.history.savePoint(),
      check: (args) => expect(args[0]).toBe(shellDoc.history.getState()),
    }
  },
  'History.onChangeCursor': () => {
    const { doc, shellDoc } = createDesignerEnv()
    const { history } = shellDoc
    // a second record to move between
    history.savePoint()
    doc.getNode('text_a')!.setPropValue('text', 'changed')
    let atLatest = true
    return {
      subscribe: (listener) => history.onChangeCursor(listener),
      trigger: () => {
        if (atLatest) {
          history.back()
        } else {
          history.forward()
        }
        atLatest = !atLatest
      },
    }
  },

  // model/dragon.ts
  'Dragon.onDragstart': () => {
    const { designer } = createDesignerEnv()
    const dragon = new Dragon(designer.dragon)
    return {
      subscribe: (listener) => dragon.onDragstart(listener),
      trigger: () => {
        designer.dragon.emitter.emit('dragstart', { type: 'LocateEvent' })
      },
      check: (args) => {
        expect(args[0]).toBeInstanceOf(LocateEvent)
        expect(args[0].type).toBe('LocateEvent')
      },
    }
  },
  'Dragon.onDrag': () => {
    const { designer } = createDesignerEnv()
    const dragon = new Dragon(designer.dragon)
    return {
      subscribe: (listener) => dragon.onDrag(listener),
      trigger: () => {
        designer.dragon.emitter.emit('drag', { type: 'LocateEvent' })
      },
      check: (args) => expect(args[0]).toBeInstanceOf(LocateEvent),
    }
  },
  'Dragon.onDragend': () => {
    const { designer } = createDesignerEnv()
    const dragon = new Dragon(designer.dragon)
    return {
      subscribe: (listener) => dragon.onDragend(listener),
      trigger: () => {
        designer.dragon.emitter.emit('dragend', {
          dragObject: { type: 'node', nodes: [] },
          copy: true,
        })
      },
      check: (args) => {
        expect(args[0].dragObject).toBeInstanceOf(DragObject)
        expect(args[0].copy).toBe(true)
      },
    }
  },

  // model/active-tracker.ts
  'ActiveTracker.onChange': () => {
    const { designer, doc } = createDesignerEnv()
    const tracker = new ActiveTracker(designer.activeTracker)
    const node = doc.getNode('text_a')!
    return {
      subscribe: (listener) => tracker.onChange(listener),
      trigger: () => designer.activeTracker.track(node),
      check: (args) => expect(innerOf(args[0].node)).toBe(node),
    }
  },

  // model/setting-field.ts
  'SettingField.onEffect': () => {
    const { shellDoc } = createDesignerEnv()
    const field = shellDoc.getNodeById('text_a')!.settingEntry.get('text')
    let value = 0
    return {
      // the effect reads the field value, so changing it re-runs the effect
      subscribe: (listener) => field.onEffect(() => listener(field.getValue())),
      trigger: () => field.setValue(++value),
      check: (args) => expect(args[0]).toBe(value),
    }
  },
}

describe('shell listener disposers', () => {
  it.each(Object.keys(cases))(
    '%s returns a disposer that unbinds the listener',
    async (name) => {
      const { subscribe, trigger, check } = cases[name]()
      const listener = vi.fn()

      const dispose = subscribe(listener)
      expect(dispose).toBeTypeOf('function')

      const before = listener.mock.calls.length
      await trigger()
      expect(listener.mock.calls.length).toBe(before + 1)
      check?.(listener.mock.lastCall!)

      ;(dispose as () => void)()
      await trigger()
      expect(listener).toHaveBeenCalledTimes(before + 1)

      expect(() => (dispose as () => void)()).not.toThrow()
    },
  )
})

describe('shell listener disposer coverage', () => {
  it('has a disposer case for every on* method of every shell class', () => {
    const utilsClass = Object.getPrototypeOf(new Common().utils).constructor
    const classes = [
      ...Object.values(api),
      ...Object.values(model),
      utilsClass,
    ].filter(
      (value): value is new (...args: any[]) => unknown =>
        typeof value === 'function' && !!value.prototype,
    )

    const methods = new Set<string>()
    for (const cls of classes) {
      for (const key of Object.getOwnPropertyNames(cls.prototype)) {
        const descriptor = Object.getOwnPropertyDescriptor(cls.prototype, key)
        if (/^on[A-Z]/.test(key) && typeof descriptor?.value === 'function') {
          methods.add(`${cls.name}.${key}`)
        }
      }
    }

    const covered = new Set(
      Object.keys(cases).map((name) => name.split(' ')[0]),
    )
    expect([...methods].sort()).toEqual([...covered].sort())
  })
})
