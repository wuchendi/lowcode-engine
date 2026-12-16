import { DesignerToken } from '@cdlab996/lowcode-designer'
import type { Focusable } from '@cdlab996/lowcode-engine-core'
import { observer } from '@cdlab996/lowcode-shared/react'
import classNames from 'classnames'
import { Component } from 'react'
import type { Workbench } from '../workbench'
import { LeftPanePanels, PanelSlots } from './left-pane-panels'
import { hasStoredPaneSize, LEFT_PANE_SIZE, readPaneSizes } from './pane-size'

/** The panels over the canvas; a click elsewhere closes the open one. */
export class LeftFloatPane extends Component<{ workbench: Workbench }> {
  private dispose?: () => void

  private focusing?: Focusable

  private shell: HTMLElement | null = null

  private get panel() {
    return this.props.workbench.openLeftPanel(false)
  }

  componentDidMount() {
    const { workbench } = this.props
    const triggerClose = (e: any) => {
      if (!this.panel) return
      // Do not close the current panel when the MouseEvent target is the insertion placeholder
      if (e.originalEvent?.target?.classList.contains('insertion')) return
      // If an ancestor of the target has data-keep-visible-while-dragging="true", the panel owning the target
      // should not close while the target is dragged inside the panel
      const panelElem = e.originalEvent?.target.closest(
        'div[data-keep-visible-while-dragging="true"]',
      )
      if (panelElem) return
      this.panel.hide()
    }
    this.dispose = workbench.events.on('designer.drag', triggerClose)

    this.focusing = workbench.focusTracker.create({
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
          workbench.services
            .get(DesignerToken)
            .project.simulator?.contentWindow?.document.documentElement.contains(
              target,
            )
        ) {
          return false
        }
        // Clicked the settings area
        if (target.closest('.lc-right-area')) {
          return false
        }
        // Clicking a popup/dialog outside the editing area, the left plugin bar, etc. does not blur
        const clicked = target.closest('.lc-workbench')
        if (!clicked) {
          return true
        }
        // The workbench of another engine
        if (clicked !== this.shell?.closest('.lc-workbench')) {
          return false
        }
        // Apart from the settings area and the iframe, nothing counts as losing focus
        if (target.closest('.lc-workbench-body')) {
          return true
        }
        // Its own button toggles it
        const dock = target.closest<HTMLElement>('[data-dock]')
        return !!dock && dock.dataset.dock === this.panel?.name
      },
      onEsc: () => {
        this.panel?.hide()
      },
      onBlur: () => {
        this.panel?.hide()
      },
    })

    this.onEffect()
  }

  onEffect() {
    if (this.panel) this.focusing?.active()
    else this.focusing?.suspense()
  }

  componentDidUpdate() {
    this.onEffect()
  }

  componentWillUnmount() {
    this.focusing?.purge()
    this.dispose?.()
  }

  render() {
    const { workbench } = this.props
    const { panel } = this
    const { config } = workbench
    const width = hasStoredPaneSize(config, 'leftPaneWidth')
      ? readPaneSizes(config).leftPaneWidth
      : (panel?.config.width ?? LEFT_PANE_SIZE.default)
    return (
      <div
        ref={(ref) => {
          this.shell = ref
        }}
        className={classNames('lc-left-float-pane', {
          'lc-area-visible': panel,
        })}
        style={{ width }}
      >
        <PanelSlots workbench={workbench} pinned={false} />
        <LeftPanePanels workbench={workbench} />
      </div>
    )
  }
}
observer(LeftFloatPane)
