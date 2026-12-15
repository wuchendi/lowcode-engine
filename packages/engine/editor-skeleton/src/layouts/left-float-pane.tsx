import type { Focusable } from '@cdlab996/lowcode-engine-core'
import { observer } from '@cdlab996/lowcode-shared/react'
import type {
  IPublicApiProject,
  IPublicTypePanelConfig,
} from '@cdlab996/lowcode-types'
import classNames from 'classnames'
import { Component } from 'react'
import type { Area } from '../area'
import type { Panel } from '../widget/panel'
import { LeftPanePanels, PanelSlots } from './left-pane-panels'
import { hasStoredPaneSize, LEFT_PANE_SIZE, readPaneSizes } from './pane-size'

export default class LeftFloatPane extends Component<{
  area: Area<IPublicTypePanelConfig, Panel>
}> {
  private dispose?: () => void

  private focusing?: Focusable

  private shell: HTMLElement | null = null

  componentDidMount() {
    const { area } = this.props
    const triggerClose = (e: any) => {
      if (!area.visible) return
      // Do not close the current panel when the MouseEvent target is the insertion placeholder
      if (e.originalEvent?.target?.classList.contains('insertion')) return
      // If an ancestor of the target has data-keep-visible-while-dragging="true", the panel owning the target
      // should not close while the target is dragged inside the panel
      const panelElem = e.originalEvent?.target.closest(
        'div[data-keep-visible-while-dragging="true"]',
      )
      if (panelElem) return
      area.setVisible(false)
    }
    area.skeleton.editor.eventBus.on('designer.drag', triggerClose)

    this.dispose = () => {
      area.skeleton.editor.removeListener('designer.drag', triggerClose)
    }

    const project: IPublicApiProject | undefined =
      area.skeleton.editor.get('project')

    this.focusing = area.skeleton.focusTracker.create({
      range: (e) => {
        const target = e.target as HTMLElement
        if (!target) {
          return false
        }
        if (this.shell?.contains(target)) {
          return true
        }
        // Clicking inside the iframe counts as losing focus
        if (
          (
            document.querySelector(
              '.lc-simulator-content-frame',
            ) as HTMLIFrameElement
          )?.contentWindow?.document.documentElement.contains(target)
        ) {
          return false
        }
        if (
          project?.simulatorHost?.contentWindow?.document.documentElement.contains(
            target,
          )
        ) {
          return false
        }
        // Clicked the settings area
        if (document.querySelector('.lc-right-area')?.contains(target)) {
          return false
        }
        // Clicking a popup/dialog outside the editing area, the left plugin bar, etc. does not blur
        if (!document.querySelector('.lc-workbench')?.contains(target)) {
          return true
        }
        // Apart from the settings area and the iframe, nothing counts as losing focus
        if (document.querySelector('.lc-workbench-body')?.contains(target)) {
          return true
        }
        const docks = area.current?.getAssocDocks()
        if (docks && docks?.length) {
          return docks.some((dock) => dock.getDOMNode()?.contains(target))
        }
        return false
      },
      onEsc: () => {
        this.props.area.setVisible(false)
      },
      onBlur: () => {
        this.props.area.setVisible(false)
      },
    })

    this.onEffect()
  }

  onEffect() {
    const { area } = this.props
    if (area.visible) {
      this.focusing?.active()
      // Close the panel in the current fixed area
      // TODO: find a better place for this
      const fixedContainer = area?.skeleton?.leftFixedArea?.container
      const currentFixed = fixedContainer?.current
      if (currentFixed) {
        fixedContainer.unactive(currentFixed)
      }
    } else {
      this.focusing?.suspense()
    }
  }

  componentDidUpdate() {
    this.onEffect()
  }

  componentWillUnmount() {
    this.focusing?.purge()
    this.dispose?.()
  }

  render() {
    const { area } = this.props
    const width = hasStoredPaneSize('leftPaneWidth')
      ? readPaneSizes().leftPaneWidth
      : (area.current?.config.props?.width ?? LEFT_PANE_SIZE.default)
    return (
      <div
        ref={(ref) => {
          this.shell = ref
        }}
        className={classNames('lc-left-float-pane', {
          'lc-area-visible': area.visible,
        })}
        style={{ width }}
      >
        <PanelSlots panels={area.container.items} />
        <LeftPanePanels skeleton={area.skeleton} />
      </div>
    )
  }
}
observer(LeftFloatPane)
