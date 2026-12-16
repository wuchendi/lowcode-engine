import { observer } from '@cdlab996/lowcode-shared/react'
import { WidgetView } from '../components/item-views'
import type { Workbench } from '../workbench'

const SIDES = ['left', 'center', 'right'] as const

/** The bar below the top bar; its widgets are at the right by default. */
export const SubTopArea = observer(function SubTopArea({
  workbench,
  itemClassName,
}: {
  workbench: Workbench
  itemClassName?: string
}) {
  const widgets = workbench.widgetsOf('subTop').filter((item) => item.visible)
  if (!widgets.length) return null
  return (
    <div className="lc-workspace-sub-top-area lc-sub-top-area engine-actionpane lc-area-visible">
      {SIDES.map((side) => {
        const items = widgets.filter(
          ({ config }) => (config.align ?? 'right') === side,
        )
        return (
          items.length > 0 && (
            <div
              key={side}
              className={`lc-workspace-sub-top-area-${side} lc-sub-top-area-${side}`}
            >
              {items.map((widget) => (
                <div key={widget.id} className={itemClassName}>
                  <WidgetView widget={widget} />
                </div>
              ))}
            </div>
          )
        )
      })}
    </div>
  )
})
