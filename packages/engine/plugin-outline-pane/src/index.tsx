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
    const { skeleton, config, canvas, project } = ctx

    let isInFloatArea = true
    const hasPreferenceForOutline = config
      .getPreference()
      .contains('outline-pane-pinned-status-isFloat', 'skeleton')
    if (hasPreferenceForOutline) {
      isInFloatArea = config
        .getPreference()
        .get('outline-pane-pinned-status-isFloat', 'skeleton')
    }
    const showingPanes = {
      masterPane: false,
      backupPane: false,
    }
    const treeMaster = new TreeMaster(ctx)
    ctx.onDispose(() => treeMaster.purge())

    skeleton.add({
      area: 'leftArea',
      name: 'outlinePane',
      type: 'PanelDock',
      index: -1,
      content: {
        name: MasterPaneName,
        props: {
          icon: ApartmentOutlined,
          description: treeMaster.pluginContext.intlNode('Outline Tree'),
        },
        content: OutlinePaneContext,
      },
      panelProps: {
        area: isInFloatArea ? 'leftFloatArea' : 'leftFixedArea',
        keepVisibleWhileDragging: true,
        ...config.get('defaultOutlinePaneProps'),
      },
      contentProps: {
        treeMaster,
        paneName: MasterPaneName,
        pluginContext: ctx,
      },
    })

    skeleton.add({
      area: 'rightArea',
      name: BackupPaneName,
      type: 'Panel',
      props: {
        hiddenWhenInit: true,
      },
      content: OutlinePaneContext,
      contentProps: {
        paneName: BackupPaneName,
        treeMaster,
        pluginContext: ctx,
      },
      index: 1,
    })

    // Handle switching between the master pane and the backup pane
    const switchPanes = () => {
      const isDragging = canvas.dragon?.dragging
      const hasVisibleTreeBoard =
        showingPanes.backupPane || showingPanes.masterPane
      const shouldShowBackupPane = isDragging && !hasVisibleTreeBoard

      if (shouldShowBackupPane) {
        skeleton.showPanel(BackupPaneName)
      } else {
        skeleton.hidePanel(BackupPaneName)
      }
    }
    for (const off of [
      canvas.dragon?.onDragstart(switchPanes),
      canvas.dragon?.onDragend(switchPanes),
    ]) {
      if (off) ctx.onDispose(off)
    }
    skeleton.onShowPanel((key?: string) => {
      if (key === MasterPaneName) {
        showingPanes.masterPane = true
      }
      if (key === BackupPaneName) {
        showingPanes.backupPane = true
      }
    })
    skeleton.onHidePanel((key?: string) => {
      if (key === MasterPaneName) {
        showingPanes.masterPane = false
        switchPanes()
      }
      if (key === BackupPaneName) {
        showingPanes.backupPane = false
      }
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
