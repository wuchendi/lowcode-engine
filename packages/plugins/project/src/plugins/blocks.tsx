import { BlockOutlined, DeleteOutlined } from '@ant-design/icons'
import { common } from '@cdlab996/lowcode-engine'
import type {
  IPublicModelNode,
  IPublicModelPluginContext,
  IPublicTypeNodeSchema,
} from '@cdlab996/lowcode-types'
import {
  IPublicEnumDragObjectType,
  IPublicEnumTransformStage,
} from '@cdlab996/lowcode-types'
import { Input, Modal, message } from 'antd'
import React, { useEffect, useRef, useState } from 'react'
import { i18nTitle, intl } from '../locale'
import type { Block, BlockStore } from '../utils/blocks'
import { createBlockStore } from '../utils/blocks'
import type { ProjectRuntime } from '../utils/storage'

const listeners = new Set<() => void>()
const changed = () => {
  for (const listener of listeners) listener()
}

/** The node title in the designer locale, or its component name. */
export function defaultBlockName(node: IPublicModelNode) {
  const title = common.utils.intl(node.title)
  return typeof title === 'string' && title ? title : node.componentName
}

/** Asks for a name and saves the node as a block. */
function saveAsBlock(store: BlockStore, node: IPublicModelNode) {
  let name = defaultBlockName(node)
  // OK is disabled while the name is empty
  const dialog = Modal.confirm({
    centered: true,
    title: intl('SaveAsBlock'),
    icon: null,
    width: 400,
    okText: intl('Ok'),
    cancelText: intl('Cancel'),
    okButtonProps: { disabled: !name.trim() },
    content: (
      <Input
        autoFocus
        defaultValue={name}
        placeholder={intl('BlockName')}
        onChange={(event) => {
          name = event.target.value
          dialog.update({ okButtonProps: { disabled: !name.trim() } })
        }}
      />
    ),
    onOk: () => {
      store.save(
        name.trim(),
        node.exportSchema(
          IPublicEnumTransformStage.Save,
        ) as IPublicTypeNodeSchema,
      )
      changed()
      message.success(intl('BlockSaved'))
    },
  })
}

/** Inserts a copy after the selected node, or at the end of the page. */
function insertBlock(ctx: IPublicModelPluginContext, block: Block) {
  const doc = ctx.project.currentDocument
  const root = doc?.root
  if (!doc || !root) return
  const selected = doc.selection.getNodes()[0]
  const parent = selected && !selected.isRootNode ? selected.parent : root
  const at =
    selected && !selected.isRootNode && selected.index !== undefined
      ? selected.index + 1
      : undefined
  const inserted = doc.insertNode(parent ?? root, block.schema, at, true)
  if (inserted) doc.selection.select(inserted.id)
}

function BlocksPane({
  ctx,
  store,
}: {
  ctx: IPublicModelPluginContext
  store: BlockStore
}) {
  const [blocks, setBlocks] = useState(store.list)
  const list = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const refresh = () => setBlocks(store.list())
    listeners.add(refresh)
    return () => {
      listeners.delete(refresh)
    }
  }, [])

  // Dragging a block drops a copy of its nodes into the canvas
  useEffect(() => {
    const shell = list.current
    const dragon = ctx.canvas.dragon
    if (!shell || !dragon) return
    dragon.from(shell, (event: MouseEvent) => {
      const item = (event.target as Element).closest<HTMLElement>(
        '[data-block-id]',
      )
      const block = store.list().find((b) => b.id === item?.dataset.blockId)
      return block
        ? { type: IPublicEnumDragObjectType.NodeData, data: block.schema }
        : null
    })
  }, [ctx, store])

  const remove = (block: Block) => {
    Modal.confirm({
      centered: true,
      title: intl('DeleteBlock'),
      content: intl('DeleteBlockConfirm', { name: block.name }),
      okText: intl('Ok'),
      cancelText: intl('Cancel'),
      onOk: () => {
        store.remove(block.id)
        changed()
      },
    })
  }

  return (
    <div className="lowcode-blocks-pane tw:px-4 tw:py-3">
      {blocks.length === 0 && (
        <div className="tw:text-xs tw:text-text-light">{intl('NoBlocks')}</div>
      )}
      <ul ref={list} className="tw:m-0 tw:list-none tw:p-0">
        {blocks.map((block) => (
          <li
            key={block.id}
            data-block-id={block.id}
            className="lowcode-blocks-item tw:mb-1.5 tw:flex tw:cursor-grab tw:select-none tw:items-center tw:gap-1.5 tw:rounded tw:border tw:border-line tw:px-2 tw:py-1.5 tw:hover:border-brand"
            title={intl('BlockItemTip')}
            onClick={() => insertBlock(ctx, block)}
          >
            <BlockOutlined />
            <span className="tw:flex-1 tw:overflow-hidden">{block.name}</span>
            <DeleteOutlined
              title={intl('DeleteBlock')}
              className="lowcode-blocks-remove tw:text-text-light tw:hover:text-brand"
              onClick={(event: React.MouseEvent) => {
                event.stopPropagation()
                remove(block)
              }}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Reusable node trees: saved from the node toolbar, inserted from a panel. */
export function createBlocksPlugin(runtime: ProjectRuntime) {
  const store = createBlockStore(window.localStorage, `blocks:${runtime}`)
  const BlocksPlugin = (ctx: IPublicModelPluginContext) => ({
    init() {
      ctx.material.addBuiltinComponentAction({
        name: 'saveAsBlock',
        content: {
          icon: <BlockOutlined />,
          title: i18nTitle('保存为区块', 'Save as block'),
          action: (node: IPublicModelNode) => saveAsBlock(store, node),
        },
        condition: (node: IPublicModelNode) => !node.isRootNode,
        important: true,
      })
      const pane = ctx.skeleton.add({
        area: 'leftArea',
        type: 'PanelDock',
        name: 'blocksPane',
        content: () => <BlocksPane ctx={ctx} store={store} />,
        props: {
          align: 'top',
          icon: <BlockOutlined />,
          description: i18nTitle('区块', 'Blocks'),
        },
        panelProps: { width: '240px', title: i18nTitle('区块', 'Blocks') },
      })
      pane?.disable?.()
      ctx.project.onSimulatorRendererReady(() => pane?.enable?.())
    },
  })

  BlocksPlugin.pluginName = 'BlocksPlugin'
  return BlocksPlugin
}
