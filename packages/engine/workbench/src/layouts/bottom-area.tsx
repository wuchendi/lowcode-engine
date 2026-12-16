import { observer } from '@cdlab996/lowcode-shared/react'
import classNames from 'classnames'
import { PanelView } from '../components/item-views'
import type { Workbench } from '../workbench'

export const BottomArea = observer(function BottomArea({
  workbench,
}: {
  workbench: Workbench
}) {
  const panels = workbench.panelsOf('bottom')
  if (!panels.length) return null
  return (
    <div
      className={classNames('lc-bottom-area', {
        'lc-area-visible': panels.some((panel) => panel.visible),
      })}
    >
      {panels.map((panel) => (
        <PanelView key={panel.id} panel={panel} />
      ))}
    </div>
  )
})
