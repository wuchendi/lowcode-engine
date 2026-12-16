import {
  CopyOutlined,
  DeleteOutlined,
  EyeInvisibleOutlined,
  LockOutlined,
  UnlockOutlined,
} from '@ant-design/icons'
import type {
  IPublicModelNode,
  IPublicTypeComponentAction,
  IPublicTypeMetadataTransducer,
} from '@cdlab996/lowcode-types'
import { isActionContentObject } from '@cdlab996/lowcode-utils'
import type { Designer } from './designer'
import { intlNode } from './locale'
import { componentDefaults } from './transducers'

function deduplicateRef(node: IPublicModelNode | null | undefined) {
  const currentRef = node?.getPropValue('ref')
  if (currentRef) {
    node?.setPropValue(
      'ref',
      `${node.componentName.toLowerCase()}-${Math.random().toString(36).slice(2, 9)}`,
    )
  }
  node?.children?.forEach(deduplicateRef)
}

export class ComponentActions {
  private readonly metadataTransducers: {
    transducer: IPublicTypeMetadataTransducer
    level: number
  }[] = []

  /** What changes the actions, in the order it was registered */
  private readonly changes = new Set<
    (actions: IPublicTypeComponentAction[]) => IPublicTypeComponentAction[]
  >()

  private readonly builtin: IPublicTypeComponentAction[] = [
    {
      name: 'remove',
      content: {
        icon: DeleteOutlined,
        title: intlNode('remove'),
        /* istanbul ignore next */
        action(node: IPublicModelNode) {
          node.remove()
        },
      },
      important: true,
    },
    {
      name: 'hide',
      content: {
        icon: EyeInvisibleOutlined,
        title: intlNode('hide'),
        /* istanbul ignore next */
        action(node: IPublicModelNode) {
          node.visible = false
        },
      },
      /* istanbul ignore next */
      condition: (node: IPublicModelNode) => {
        return node.componentMeta?.isModal
      },
      important: true,
    },
    {
      name: 'copy',
      content: {
        icon: CopyOutlined,
        title: intlNode('copy'),
        /* istanbul ignore next */
        action: (node: IPublicModelNode) => {
          // node.remove();
          const { document: doc, parent, index } = node
          if (parent) {
            const newNode = doc?.insertNode(
              parent,
              node,
              (index ?? 0) + 1,
              true,
            )
            deduplicateRef(newNode)
            newNode?.select()
            const { isRGL, rglNode } =
              this.designer.currentDocument?.getNode(node.id)?.getRGL() ?? {}
            if (isRGL) {
              // Copy the layout info
              const layout: any = rglNode?.getPropValue('layout') || []
              const curLayout = layout.filter(
                (item: any) => item.i === node.getPropValue('fieldId'),
              )
              if (curLayout && curLayout[0]) {
                layout.push({
                  ...curLayout[0],
                  i: newNode?.getPropValue('fieldId'),
                })
                rglNode?.setPropValue('layout', layout)
                // When copying a tile block, scroll to the affected position
                setTimeout(() => {
                  const { project, currentDocument } = this.designer
                  const copied = newNode && currentDocument?.getNode(newNode.id)
                  if (copied) project.simulator?.scrollToNode(copied)
                }, 10)
              }
            }
          }
        },
      },
      important: true,
    },
    {
      name: 'lock',
      content: {
        icon: LockOutlined, // lock icon
        title: intlNode('lock'),
        /* istanbul ignore next */
        action(node: IPublicModelNode) {
          node.lock()
        },
      },
      /* istanbul ignore next */
      condition: (node: IPublicModelNode) => {
        return (
          this.designer.config.get('enableCanvasLock', false) &&
          node.isContainerNode &&
          !node.isLocked
        )
      },
      important: true,
    },
    {
      name: 'unlock',
      content: {
        icon: UnlockOutlined, // unlock icon
        title: intlNode('unlock'),
        /* istanbul ignore next */
        action(node: IPublicModelNode) {
          node.lock(false)
        },
      },
      /* istanbul ignore next */
      condition: (node: IPublicModelNode) => {
        return (
          this.designer.config.get('enableCanvasLock', false) &&
          node.isContainerNode &&
          node.isLocked
        )
      },
      important: true,
    },
  ]

  constructor(private readonly designer: Designer) {
    this.registerMetadataTransducer(componentDefaults)
  }

  /** The built-in actions with every registered change applied. */
  get actions(): IPublicTypeComponentAction[] {
    let { builtin: actions } = this
    for (const change of this.changes) actions = change(actions)
    return actions
  }

  private change(
    change: (
      actions: IPublicTypeComponentAction[],
    ) => IPublicTypeComponentAction[],
  ) {
    this.changes.add(change)
    return () => {
      this.changes.delete(change)
    }
  }

  removeBuiltinComponentAction(name: string) {
    return this.change((actions) =>
      actions.filter((action) => action.name !== name),
    )
  }

  addBuiltinComponentAction(action: IPublicTypeComponentAction) {
    return this.change((actions) => [...actions, action])
  }

  /** `handle` gets a copy of the action, to change as it likes. */
  modifyBuiltinComponentAction(
    actionName: string,
    handle: (action: IPublicTypeComponentAction) => void,
  ) {
    return this.change((actions) =>
      actions.map((action) => {
        if (action.name !== actionName) return action
        const { content } = action
        const copy = {
          ...action,
          content: isActionContentObject(content) ? { ...content } : content,
        }
        handle(copy)
        return copy
      }),
    )
  }

  /** Transducers run by level, those of one level as registered. */
  registerMetadataTransducer(
    transducer: IPublicTypeMetadataTransducer,
    level = 100,
  ) {
    const entry = { transducer, level }
    const i = this.metadataTransducers.findIndex((item) => item.level > level)
    this.metadataTransducers.splice(
      i < 0 ? this.metadataTransducers.length : i,
      0,
      entry,
    )
    return () => {
      const index = this.metadataTransducers.indexOf(entry)
      if (index > -1) this.metadataTransducers.splice(index, 1)
    }
  }

  getRegisteredMetadataTransducers(): IPublicTypeMetadataTransducer[] {
    return this.metadataTransducers.map(({ transducer }) => transducer)
  }
}
