import type { Workbench } from '../workbench'
import { PanelSlots } from './left-pane-panels'

/** The pinned panels, rendered while one of them is open. */
export function LeftPinnedPane({ workbench }: { workbench: Workbench }) {
  return (
    <div className="lc-left-fixed-pane lc-area-visible">
      <PanelSlots workbench={workbench} pinned />
    </div>
  )
}
