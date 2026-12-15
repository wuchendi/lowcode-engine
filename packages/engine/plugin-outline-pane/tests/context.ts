import type { INode, ISettingField } from '@cdlab996/lowcode-designer'
import { Designer } from '@cdlab996/lowcode-designer'
import {
  createServices,
  Event,
  TransactionsToken,
} from '@cdlab996/lowcode-engine-core'
import {
  Canvas,
  Common,
  Node,
  Project,
  SettingField,
} from '@cdlab996/lowcode-shell'
import type {
  IPublicModelPluginContext,
  IPublicTypeComponentMetadata,
  IPublicTypeRootSchema,
  IShellModelFactory,
} from '@cdlab996/lowcode-types'
import { TreeMaster } from '../src/controllers/tree-master'

const shellModelFactory: IShellModelFactory = {
  createNode: (node: INode | null | undefined) => Node.create(node),
  createSettingField: (prop: ISettingField) => SettingField.create(prop),
}

const metas: IPublicTypeComponentMetadata[] = [
  { componentName: 'Page', configure: { component: { isContainer: true } } },
  { componentName: 'Div', configure: { component: { isContainer: true } } },
  { componentName: 'Text', title: 'Text title' },
  { componentName: 'Card', configure: { component: { isContainer: true } } },
]

/** A designer with a project and the plugin context the outline receives. */
export function createContext(extraMetas: IPublicTypeComponentMetadata[] = []) {
  const services = createServices()
  const designer = new Designer({ services, shellModelFactory })
  designer.buildComponentMetasMap([...metas, ...extraMetas])
  const project = new Project(designer.project)
  const ctx = {
    project,
    canvas: new Canvas(designer),
    common: new Common(services.get(TransactionsToken)),
    event: new Event(designer.events, { prefix: 'OutlinePlugin' }),
  } as unknown as IPublicModelPluginContext
  return { services, designer, project, ctx }
}

/** A page: a Div with two Text children and a Card, all with ids. */
export function pageSchema(id = 'root'): IPublicTypeRootSchema {
  return {
    componentName: 'Page',
    id,
    props: {},
    children: [
      {
        componentName: 'Div',
        id: 'div',
        props: {},
        children: [
          { componentName: 'Text', id: 'text1', props: {} },
          { componentName: 'Text', id: 'text2', props: {}, title: 'Second' },
        ],
      },
      { componentName: 'Card', id: 'card', props: {} },
    ],
  } as IPublicTypeRootSchema
}

/** A tree master on a document opened from `schema`, and lookups into it. */
export function createTree(
  schema: IPublicTypeRootSchema = pageSchema(),
  extraMetas: IPublicTypeComponentMetadata[] = [],
) {
  const context = createContext(extraMetas)
  const doc = context.project.openDocument(schema)!
  const master = new TreeMaster(context.ctx, {})
  const tree = master.currentTree!
  const nodeOf = (id: string) => doc.getNodeById(id)!
  const treeNodeOf = (id: string) => tree.getTreeNode(nodeOf(id))
  return { ...context, doc, master, tree, nodeOf, treeNodeOf }
}
