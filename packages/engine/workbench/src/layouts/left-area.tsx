import { observer } from '@cdlab996/lowcode-shared/react'
import { PanelDock, WidgetView } from '../components/item-views'
import { Panel } from '../items'
import type { Workbench } from '../workbench'

/** The bar at the left: the buttons of the panels, and widgets. */
export const LeftArea = observer(function LeftArea({
  workbench,
}: {
  workbench: Workbench
}) {
  const items = workbench
    .itemsOf('left')
    .filter((item) => item instanceof Panel || item.visible)
  if (!items.length) return null
  const part = (bottom: boolean) =>
    items
      .filter((item) => (item.config.align === 'bottom') === bottom)
      .map((item) => (
        <div key={item.id} data-dock={item.name}>
          {item instanceof Panel ? (
            <PanelDock panel={item} />
          ) : (
            <WidgetView widget={item} />
          )}
        </div>
      ))
  return (
    <div className="lc-left-area lc-area-visible">
      <div className="lc-left-area-top">{part(false)}</div>
      <div className="lc-left-area-bottom">{part(true)}</div>
    </div>
  )
})
