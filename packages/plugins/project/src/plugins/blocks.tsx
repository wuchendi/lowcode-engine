import { BlockOutlined, DeleteOutlined } from '@ant-design/icons'
import { intl as textOf } from '@cdlab996/lowcode-engine'
import type {
  IPublicModelDocumentModel,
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
import type {
  BlocksOptions,
  PresetBlock,
  PresetInsertion,
} from '../utils/presets'
import { preparePreset } from '../utils/presets'
import type { ProjectRuntime } from '../utils/storage'

const listeners = new Set<() => void>()
const changed = () => {
  for (const listener of listeners) listener()
}

/** The node title in the designer locale, or its component name. */
export function defaultBlockName(node: IPublicModelNode) {
  const title = textOf(node.title)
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

/** Inserts nodes after the selected node, or at the end of the page. */
function insertNodes(
  doc: IPublicModelDocumentModel,
  schema: IPublicTypeNodeSchema,
) {
  const { root } = doc
  if (!root) return null
  const selected = doc.selection.getNodes()[0]
  const parent = selected && !selected.isRootNode ? selected.parent : root
  const at =
    selected && !selected.isRootNode && selected.index !== undefined
      ? selected.index + 1
      : undefined
  return doc.insertNode(parent ?? root, schema, at, true)
}

/** Prepares the insertion of a preset; tells the user when that fails. */
function prepare(
  options: BlocksOptions,
  ctx: IPublicModelPluginContext,
  doc: IPublicModelDocumentModel,
  preset: PresetBlock,
) {
  try {
    return preparePreset(options, ctx, doc, preset)
  } catch (error) {
    message.error({
      // Pressing the mouse prepares a drag, releasing it a click
      key: 'preset-block',
      content: `${intl('BlockInsertFailed')}: ${(error as Error).message}`,
    })
    return null
  }
}

/** Completes an insertion whose nodes are in the page. */
function complete(
  ctx: IPublicModelPluginContext,
  doc: IPublicModelDocumentModel,
  { name, code, schema, writeCode }: PresetInsertion,
) {
  if (code) {
    writeCode()
    ctx.project.simulatorHost?.renderer?.rerender()
    // The source pane may have unsaved edits: they get the code too
    ctx.event.emit('codeEditor.insertBlock', { documentId: doc.id, name, code })
  }
  doc.selection.select(schema.id!)
}

const ITEM_CLASS =
  'lowcode-blocks-item tw:mb-1.5 tw:flex tw:cursor-grab tw:select-none tw:items-center tw:gap-1.5 tw:rounded tw:border tw:border-line tw:px-2 tw:py-1.5 tw:hover:border-brand'

/** The title of a preset in the designer locale. */
const presetTitle = (preset: PresetBlock) =>
  textOf({ ...preset.title, type: 'i18n' }) as string

function BlocksPane({
  ctx,
  store,
  options,
}: {
  ctx: IPublicModelPluginContext
  store: BlockStore
  options?: BlocksOptions
}) {
  const presets = options?.presets ?? []
  const [blocks, setBlocks] = useState(store.list)
  const list = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const refresh = () => setBlocks(store.list())
    listeners.add(refresh)
    return () => {
      listeners.delete(refresh)
    }
  }, [])

  // Dragging a block drops a copy of its nodes into the canvas; a preset's
  // code follows once they are there
  useEffect(() => {
    const shell = list.current
    const dragon = ctx.canvas.dragon
    if (!shell || !dragon) return
    let dragged: PresetInsertion | null = null
    const offFrom = dragon.from(shell, (event: MouseEvent) => {
      dragged = null
      const { blockId, presetId } =
        (event.target as Element).closest<HTMLElement>('.lowcode-blocks-item')
          ?.dataset ?? {}
      const block = store.list().find((b) => b.id === blockId)
      const preset = options?.presets.find((p) => p.id === presetId)
      const doc = ctx.project.currentDocument
      if (options && preset && doc) dragged = prepare(options, ctx, doc, preset)
      const schema = dragged?.schema ?? block?.schema
      return schema
        ? { type: IPublicEnumDragObjectType.NodeData, data: schema }
        : null
    })
    // The designer's own listener has dropped the nodes
    const offDragend = dragon.onDragend(() => {
      const doc = ctx.project.currentDocument
      if (dragged && doc?.getNodeById(dragged.schema.id!)) {
        complete(ctx, doc, dragged)
      }
      dragged = null
    })
    return () => {
      offFrom()
      offDragend()
    }
  }, [ctx, store, options])

  const insertBlock = (block: Block) => {
    const doc = ctx.project.currentDocument
    const inserted = doc && insertNodes(doc, block.schema)
    if (inserted) doc.selection.select(inserted.id)
  }

  const insertPreset = (preset: PresetBlock) => {
    const doc = ctx.project.currentDocument
    const insertion = doc && options && prepare(options, ctx, doc, preset)
    if (insertion && insertNodes(doc, insertion.schema)) {
      complete(ctx, doc, insertion)
    }
  }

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
    <div ref={list} className="lowcode-blocks-pane tw:px-4 tw:py-3">
      {options && presets.length > 0 && (
        <>
          <div className="tw:mb-1.5 tw:text-xs tw:text-text-light">
            {intl('PresetBlocks', { library: options.library })}
          </div>
          <ul className="lowcode-blocks-presets tw:m-0 tw:mb-3 tw:list-none tw:p-0">
            {presets.map((preset) => (
              <li
                key={preset.id}
                data-preset-id={preset.id}
                className={ITEM_CLASS}
                title={intl('BlockItemTip')}
                onClick={() => insertPreset(preset)}
              >
                <BlockOutlined />
                <span className="tw:flex-1 tw:overflow-hidden">
                  {presetTitle(preset)}
                </span>
              </li>
            ))}
          </ul>
          <div className="tw:mb-1.5 tw:text-xs tw:text-text-light">
            {intl('MyBlocks')}
          </div>
        </>
      )}
      {blocks.length === 0 && (
        <div className="tw:text-xs tw:text-text-light">{intl('NoBlocks')}</div>
      )}
      <ul className="lowcode-blocks-own tw:m-0 tw:list-none tw:p-0">
        {blocks.map((block) => (
          <li
            key={block.id}
            data-block-id={block.id}
            className={ITEM_CLASS}
            title={intl('BlockItemTip')}
            onClick={() => insertBlock(block)}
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

/**
 * Reusable node trees, inserted from a panel: the designer's presets, and the
 * user's own, saved from the node toolbar.
 */
export function createBlocksPlugin(
  runtime: ProjectRuntime,
  options?: BlocksOptions,
) {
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
        content: () => <BlocksPane ctx={ctx} store={store} options={options} />,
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
