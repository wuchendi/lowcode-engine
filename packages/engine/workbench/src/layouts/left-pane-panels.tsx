import { observer } from '@cdlab996/lowcode-shared/react'
import { Component, useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import type { ISkeleton } from '../skeleton'
import type { Panel } from '../widget/panel'

const hosts = new WeakMap<Panel, HTMLDivElement>()

function getHost(panel: Panel) {
  let host = hosts.get(panel)
  if (!host) {
    host = document.createElement('div')
    host.className = 'lc-left-pane-panel'
    hosts.set(panel, host)
  }
  return host
}

/**
 * Renders the panels of both left panes in one place, each into its own host
 * element. Pinning moves a panel between the float and the fixed pane; only
 * its host element moves (see `PanelSlots`), so its content stays mounted.
 */
export class LeftPanePanels extends Component<{ skeleton: ISkeleton }> {
  render() {
    const { leftFloatArea, leftFixedArea } = this.props.skeleton.areas
    return [
      ...leftFloatArea.container.items,
      ...leftFixedArea.container.items,
    ].map((panel) => createPortal(panel.content, getHost(panel), panel.id))
  }
}
observer(LeftPanePanels)

function PanelSlot({ panel }: { panel: Panel }) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const slot = ref.current
    if (!slot) return
    const host = getHost(panel)
    slot.appendChild(host)
    return () => {
      // The panel may already be attached to the other pane's slot
      if (host.parentNode === slot) slot.removeChild(host)
    }
  }, [panel])
  return <div ref={ref} className="lc-left-pane-slot" />
}

/** Places the host elements of a pane's panels in the pane. */
export class PanelSlots extends Component<{ panels: Panel[] }> {
  render() {
    return this.props.panels.map((panel) => (
      <PanelSlot key={panel.id} panel={panel} />
    ))
  }
}
observer(PanelSlots)
