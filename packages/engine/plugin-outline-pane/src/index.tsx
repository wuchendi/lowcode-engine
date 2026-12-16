import { ApartmentOutlined } from '@ant-design/icons'
import { definePlugin } from '@cdlab996/lowcode-engine-core'
import type {
  IPublicModelDocumentModel,
  IPublicModelPluginContext,
} from '@cdlab996/lowcode-types'
import { useEffect, useState } from 'react'
import { PaneController } from './controllers/pane-controller'
import { TreeMaster } from './controllers/tree-master'
import { BackupPaneName, MasterPaneName } from './helper/consts'
import { Pane } from './views/pane'

export function OutlinePaneContext(props: {
  treeMaster?: TreeMaster

  pluginContext: IPublicModelPluginContext

  paneName: string

  hideFilter?: boolean
}) {
  const treeMaster = props.treeMaster || new TreeMaster(props.pluginContext)
  const [masterPaneController, setMasterPaneController] = useState(
    () => new PaneController(props.paneName || MasterPaneName, treeMaster),
  )
  useEffect(() => {
    return treeMaster.onPluginContextChange(() => {
      setMasterPaneController(
        new PaneController(props.paneName || MasterPaneName, treeMaster),
      )
    })
  }, [])

  useEffect(() => {
    return props.pluginContext?.project?.currentDocument?.history.onChangeCursor(
      () => {
        setMasterPaneController(
          new PaneController(props.paneName || MasterPaneName, treeMaster),
        )
      },
    )
  }, [treeMaster])
  return (
    <Pane
      treeMaster={treeMaster}
      controller={masterPaneController}
      key={masterPaneController.id}
      hideFilter={props.hideFilter}
      {...props}
    />
  )
}

/** The outline pane, and its copy at the right while something is dragged. */
export const OutlinePlugin = definePlugin({
  name: 'OutlinePlugin',
  setup(ctx) {
    const { workbench, canvas, project } = ctx
    const treeMaster = new TreeMaster(ctx)
    ctx.onDispose(() => treeMaster.purge())

    const master = workbench.add({
      type: 'panel',
      name: MasterPaneName,
      area: 'left',
      index: -1,
      icon: ApartmentOutlined,
      title: treeMaster.pluginContext.intlNode('Outline Tree'),
      keepVisibleWhileDragging: true,
      content: OutlinePaneContext,
      contentProps: {
        treeMaster,
        paneName: MasterPaneName,
        pluginContext: ctx,
      },
    })
    const backup = workbench.add({
      type: 'panel',
      name: BackupPaneName,
      area: 'right',
      open: false,
      index: 1,
      content: OutlinePaneContext,
      contentProps: {
        paneName: BackupPaneName,
        treeMaster,
        pluginContext: ctx,
      },
    })

    // While something is dragged, one of the two is open
    const switchPanes = () => {
      if (canvas.dragon?.dragging && !master.visible) backup.show()
      else backup.hide()
    }
    for (const off of [
      canvas.dragon?.onDragstart(switchPanes),
      canvas.dragon?.onDragend(switchPanes),
    ]) {
      if (off) ctx.onDispose(off)
    }
    master.onChangeVisible((visible) => {
      if (!visible) switchPanes()
    })
    let offSelection: (() => void) | undefined
    ctx.onDispose(() => offSelection?.())
    project.onChangeDocument((document: IPublicModelDocumentModel) => {
      offSelection?.()
      if (!document) {
        return
      }

      const { selection } = document

      offSelection = selection?.onSelectionChange(() => {
        const selectedNodes = selection?.getNodes()
        if (!selectedNodes || selectedNodes.length === 0) {
          return
        }
        const tree = treeMaster.currentTree
        selectedNodes.forEach((node) => {
          const treeNode = tree?.getTreeNodeById(node.id)
          tree?.expandAllAncestors(treeNode)
        })
      })
    })
  },
})
