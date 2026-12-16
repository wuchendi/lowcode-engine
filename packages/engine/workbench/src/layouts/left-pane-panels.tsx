import { observer } from '@cdlab996/lowcode-shared/react'
import { useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { PanelView } from '../components/item-views'
import type { Panel } from '../items'
import type { Workbench } from '../workbench'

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
 * element. Pinning moves a panel between the float and the pinned pane; only
 * its host element moves (see `PanelSlots`), so its content stays mounted.
 */
export const LeftPanePanels = observer(function LeftPanePanels({
  workbench,
}: {
  workbench: Workbench
}) {
  return workbench
    .panelsOf('left')
    .map((panel) =>
      createPortal(<PanelView panel={panel} />, getHost(panel), panel.id),
    )
})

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

/** Places the host elements of the pinned or the floating panels. */
export const PanelSlots = observer(function PanelSlots({
  workbench,
  pinned,
}: {
  workbench: Workbench
  pinned: boolean
}) {
  return workbench
    .panelsOf('left')
    .filter((panel) => panel.pinned === pinned)
    .map((panel) => <PanelSlot key={panel.id} panel={panel} />)
})
