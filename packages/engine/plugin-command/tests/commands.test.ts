import type { INode, ISettingField } from '@cdlab996/lowcode-designer'
import { Designer } from '@cdlab996/lowcode-designer'
import type { ILowCodePluginContextPrivate } from '@cdlab996/lowcode-engine-core'
import {
  createServices,
  EngineConfig,
  Command as InnerCommand,
  LowCodePluginManager,
} from '@cdlab996/lowcode-engine-core'
import {
  Command,
  Node,
  Plugins,
  Project,
  SettingField,
} from '@cdlab996/lowcode-shell'
import type {
  IPublicModelPluginContext,
  IPublicTypeNodeSchema,
  IPublicTypePluginMeta,
} from '@cdlab996/lowcode-types'
import { IPublicEnumTransformStage } from '@cdlab996/lowcode-types'
import { CommandPlugin } from '../src'

const shellModelFactory = {
  createNode: (node: INode | null | undefined) => Node.create(node),
  createSettingField: (prop: ISettingField) => SettingField.create(prop),
}

const pageSchema = {
  componentName: 'Page',
  id: 'root',
  props: {},
  children: [
    {
      componentName: 'Div',
      id: 'box',
      props: { title: 'box' },
      children: [
        { componentName: 'Text', id: 'text', props: { content: 'a' } },
      ],
    },
    { componentName: 'Div', id: 'aside', props: {} },
    { componentName: 'Text', id: 'leaf', props: { content: 'b' } },
  ],
}

/**
 * A plugin context like the engine's: a real designer, the shell project and
 * one shell Command per plugin over a shared command registry.
 */
async function setup() {
  const services = createServices()
  const designer = new Designer({ services, shellModelFactory } as any)
  designer.createComponentMeta({
    componentName: 'Div',
    configure: { component: { isContainer: true } },
  })
  designer.createComponentMeta({ componentName: 'Text' })

  const innerCommand = new InnerCommand()
  const project = new Project(designer.project)
  let plugins: Plugins
  const manager = new LowCodePluginManager(new EngineConfig(), {
    assembleApis(
      context: ILowCodePluginContextPrivate,
      _pluginName: string,
      meta: IPublicTypePluginMeta,
    ) {
      context.project = project
      context.plugins = plugins
      context.command = new Command(
        innerCommand,
        context as IPublicModelPluginContext,
        { commandScope: meta?.commandScope },
        context.disposables,
      )
    },
  })
  plugins = new Plugins(manager)
  await plugins.register(CommandPlugin, {}, { autoInit: true })

  project.openDocument(structuredClone(pageSchema))
  const document = project.currentDocument!
  // End the history session so that the next change is its own record
  document.history.savePoint()

  return {
    command: new Command(innerCommand),
    document,
    plugins,
  }
}

type Ctx = Awaited<ReturnType<typeof setup>>

/** The node tree of the document: ids, component names, props, children. */
function tree(ctx: Ctx) {
  const strip = (schema: IPublicTypeNodeSchema): any => ({
    id: schema.id,
    componentName: schema.componentName,
    props: schema.props ?? {},
    children: Array.isArray(schema.children)
      ? schema.children.map((child) => strip(child as IPublicTypeNodeSchema))
      : [],
  })
  return strip(ctx.document.exportSchema(IPublicEnumTransformStage.Save)!)
}

const ids = (ctx: Ctx, parentId: string) =>
  ctx.document.getNodeById(parentId)!.children!.map((node) => node.id)

/** Runs a command and returns the error it raised. */
function errorOf(ctx: Ctx, name: string, args: any): Error {
  try {
    ctx.command.executeCommand(name, args)
  } catch (error) {
    return error as Error
  }
  throw new Error(`'${name}' did not throw`)
}

interface Case {
  args: any
  error: string
}

interface CommandSpec {
  run: (ctx: Ctx) => void
  errors: Case[]
}

/** Every registered command: a successful run and its error paths. */
const commands: Record<string, CommandSpec> = {
  'node:add': {
    run(ctx) {
      ctx.command.executeCommand('node:add', {
        parentNodeId: 'box',
        nodeSchema: { componentName: 'Text', id: 'added', props: { n: 1 } },
        index: 1,
      })
      expect(ids(ctx, 'box')).toEqual(['text', 'added'])
      expect(tree(ctx).children[0].children[1]).toEqual({
        id: 'added',
        componentName: 'Text',
        props: { n: 1 },
        children: [],
      })
    },
    errors: [
      {
        args: { parentNodeId: 'none', nodeSchema: { componentName: 'Text' } },
        error: "Can not find node 'none'.",
      },
      {
        args: {
          parentNodeId: 'leaf',
          nodeSchema: { componentName: 'Text' },
          index: 0,
        },
        error: "Node 'leaf' is not a container node.",
      },
      {
        args: { parentNodeId: 'box', nodeSchema: { id: 'x' }, index: 0 },
        error: 'Invalid node.',
      },
      {
        args: {
          parentNodeId: 'box',
          nodeSchema: { componentName: 'Text' },
          index: -1,
        },
        error: "Invalid index '-1'.",
      },
      {
        args: {
          parentNodeId: 'box',
          nodeSchema: { componentName: 'Text' },
          index: 2,
        },
        error: "Invalid index '2'.",
      },
    ],
  },
  'node:move': {
    run(ctx) {
      ctx.command.executeCommand('node:move', {
        nodeId: 'leaf',
        targetNodeId: 'aside',
      })
      expect(ids(ctx, 'root')).toEqual(['box', 'aside'])
      expect(ids(ctx, 'aside')).toEqual(['leaf'])

      ctx.command.executeCommand('node:move', {
        nodeId: 'text',
        targetNodeId: 'aside',
        index: 1,
      })
      expect(ids(ctx, 'box')).toEqual([])
      expect(ids(ctx, 'aside')).toEqual(['leaf', 'text'])
      expect(tree(ctx).children[1].children[1].props).toEqual({ content: 'a' })
    },
    errors: [
      {
        args: { targetNodeId: 'box' },
        error: 'Invalid node id.',
      },
      {
        args: { nodeId: 'leaf' },
        error: 'Invalid target node id.',
      },
      {
        args: { nodeId: 'none', targetNodeId: 'box' },
        error: "Can not find node 'none'.",
      },
      {
        args: { nodeId: 'leaf', targetNodeId: 'none' },
        error: "Can not find node 'none'.",
      },
      {
        args: { nodeId: 'box', targetNodeId: 'leaf' },
        error: "Node 'leaf' is not a container node.",
      },
      {
        args: { nodeId: 'leaf', targetNodeId: 'box', index: -1 },
        error: "Invalid index '-1'.",
      },
      {
        args: { nodeId: 'leaf', targetNodeId: 'box', index: 2 },
        error: "Invalid index '2'.",
      },
    ],
  },
  'node:remove': {
    run(ctx) {
      ctx.command.executeCommand('node:remove', { nodeId: 'box' })
      expect(ids(ctx, 'root')).toEqual(['aside', 'leaf'])
      expect(ctx.document.getNodeById('text')).toBeNull()
    },
    errors: [{ args: { nodeId: 'none' }, error: "Can not find node 'none'." }],
  },
  'node:update': {
    run(ctx) {
      ctx.command.executeCommand('node:update', {
        nodeId: 'leaf',
        nodeSchema: {
          componentName: 'Text',
          id: 'leaf',
          props: { content: 'c', size: 2 },
        },
      })
      expect(tree(ctx).children[2]).toEqual({
        id: 'leaf',
        componentName: 'Text',
        props: { content: 'c', size: 2 },
        children: [],
      })
    },
    errors: [
      {
        args: { nodeId: 'none', nodeSchema: { componentName: 'Text' } },
        error: "Can not find node 'none'.",
      },
      {
        args: { nodeId: 'leaf', nodeSchema: { props: {} } },
        error: 'Invalid node.',
      },
    ],
  },
  'node:updateProps': {
    run(ctx) {
      ctx.command.executeCommand('node:updateProps', {
        nodeId: 'box',
        props: { title: 'changed', width: 10 },
      })
      expect(tree(ctx).children[0].props).toEqual({
        title: 'changed',
        width: 10,
      })
    },
    errors: [
      {
        args: { nodeId: 'none', props: { a: 1 } },
        error: "Can not find node 'none'.",
      },
    ],
  },
  'node:removeProps': {
    run(ctx) {
      ctx.command.executeCommand('node:removeProps', {
        nodeId: 'leaf',
        propNames: ['content', 'missing'],
      })
      expect(tree(ctx).children[2].props).toEqual({})
    },
    errors: [
      {
        args: { nodeId: 'none', propNames: ['content'] },
        error: "Can not find node 'none'.",
      },
    ],
  },
  'history:undo': {
    run(ctx) {
      const before = tree(ctx)
      ctx.command.executeCommand('node:remove', { nodeId: 'leaf' })
      const after = tree(ctx)
      expect(after).not.toEqual(before)

      ctx.command.executeCommand('history:undo', {})
      expect(tree(ctx)).toEqual(before)
    },
    errors: [{ args: {}, error: 'Can not undo.' }],
  },
  'history:redo': {
    run(ctx) {
      ctx.command.executeCommand('node:updateProps', {
        nodeId: 'leaf',
        props: { content: 'z' },
      })
      const after = tree(ctx)
      ctx.command.executeCommand('history:undo', {})
      expect(tree(ctx).children[2].props).toEqual({ content: 'b' })

      ctx.command.executeCommand('history:redo', {})
      expect(tree(ctx)).toEqual(after)
    },
    errors: [{ args: {}, error: 'Can not redo.' }],
  },
}

describe('plugin-command', () => {
  let ctx: Ctx

  beforeEach(async () => {
    ctx = await setup()
  })

  it('registers exactly the tested commands', () => {
    expect(
      ctx.command
        .listCommands()
        .map((command) => command.name)
        .sort(),
    ).toEqual(Object.keys(commands).sort())
  })

  it('describes every command and its parameters', () => {
    for (const command of ctx.command.listCommands()) {
      expect(command.description, command.name).toBeTruthy()
    }
    const add = ctx.command
      .listCommands()
      .find((command) => command.name === 'node:add')!
    expect(add.parameters!.map((parameter) => parameter.name)).toEqual([
      'parentNodeId',
      'nodeSchema',
      'index',
    ])
  })

  describe.each(Object.entries(commands))('%s', (name, spec) => {
    it('changes the document schema', () => {
      spec.run(ctx)
    })

    it.each(spec.errors)('throws "$error"', ({ args, error }) => {
      const before = tree(ctx)
      expect(errorOf(ctx, name, args).message).toBe(error)
      expect(tree(ctx)).toEqual(before)
    })

    it('reports its errors to onCommandError instead of throwing', () => {
      const onError = vi.fn()
      ctx.command.onCommandError(onError)
      const [{ args, error }] = spec.errors

      expect(() => ctx.command.executeCommand(name, args)).not.toThrow()
      expect(onError).toHaveBeenCalledTimes(1)
      expect(onError.mock.calls[0][0]).toBe(name)
      expect(onError.mock.calls[0][1].message).toBe(error)
    })
  })

  describe('history', () => {
    it.each([
      [
        'node:add',
        {
          parentNodeId: 'aside',
          nodeSchema: { componentName: 'Text', id: 'n' },
          index: 0,
        },
      ],
      ['node:move', { nodeId: 'leaf', targetNodeId: 'box', index: 0 }],
      ['node:remove', { nodeId: 'text' }],
      [
        'node:update',
        {
          nodeId: 'box',
          nodeSchema: { componentName: 'Div', id: 'box', props: { x: 1 } },
        },
      ],
      ['node:updateProps', { nodeId: 'box', props: { title: 'y' } }],
      ['node:removeProps', { nodeId: 'box', propNames: ['title'] }],
    ])('undoes and redoes %s', (name, args) => {
      const before = tree(ctx)
      ctx.command.executeCommand(name, args)
      const after = tree(ctx)
      expect(after).not.toEqual(before)

      ctx.command.executeCommand('history:undo', {})
      expect(tree(ctx)).toEqual(before)
      ctx.command.executeCommand('history:redo', {})
      expect(tree(ctx)).toEqual(after)
    })

    it('undoes several operations step by step', () => {
      const states = [tree(ctx)]
      ctx.command.executeCommand('node:remove', { nodeId: 'leaf' })
      ctx.document.history.savePoint()
      states.push(tree(ctx))
      ctx.command.executeCommand('node:updateProps', {
        nodeId: 'box',
        props: { title: 'z' },
      })
      states.push(tree(ctx))

      ctx.command.executeCommand('history:undo', {})
      expect(tree(ctx)).toEqual(states[1])
      ctx.command.executeCommand('history:undo', {})
      expect(tree(ctx)).toEqual(states[0])
      expect(errorOf(ctx, 'history:undo', {}).message).toBe('Can not undo.')
      ctx.command.executeCommand('history:redo', {})
      ctx.command.executeCommand('history:redo', {})
      expect(tree(ctx)).toEqual(states[2])
      expect(errorOf(ctx, 'history:redo', {}).message).toBe('Can not redo.')
    })
  })

  it('unregisters its commands when the plugins are deleted', async () => {
    await ctx.plugins.delete(CommandPlugin.pluginName)
    expect(ctx.command.listCommands()).toEqual([])
  })

  it('rejects an unknown command', () => {
    expect(errorOf(ctx, 'node:unknown', {}).message).toBe(
      "Command 'node:unknown' is not registered.",
    )
  })
})
