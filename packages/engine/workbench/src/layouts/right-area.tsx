import { observer } from '@cdlab996/lowcode-shared/react'
import { PanelView } from '../components/item-views'
import type { Workbench } from '../workbench'

/** The panels at the right, rendered while one of them is open. */
export const RightArea = observer(function RightArea({
  workbench,
}: {
  workbench: Workbench
}) {
  return (
    <div className="lc-right-area engine-tabpane lc-area-visible">
      {workbench.panelsOf('right').map((panel) => (
        <PanelView key={panel.id} panel={panel} />
      ))}
    </div>
  )
})
