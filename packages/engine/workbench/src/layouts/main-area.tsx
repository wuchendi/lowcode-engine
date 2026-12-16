import { observer } from '@cdlab996/lowcode-shared/react'
import { WidgetView } from '../components/item-views'
import type { Workbench } from '../workbench'

export const MainArea = observer(function MainArea({
  workbench,
}: {
  workbench: Workbench
}) {
  return (
    <div className="lc-main-area engine-workspacepane">
      {workbench.widgetsOf('main').map((widget) => (
        <WidgetView key={widget.id} widget={widget} />
      ))}
    </div>
  )
})
