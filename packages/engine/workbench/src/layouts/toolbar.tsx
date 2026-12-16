import { observer } from '@cdlab996/lowcode-shared/react'
import { WidgetView } from '../components/item-views'
import type { Workbench } from '../workbench'

const SIDES = ['left', 'center', 'right'] as const

/** The bar above the canvas; its widgets are at the left by default. */
export const Toolbar = observer(function Toolbar({
  workbench,
}: {
  workbench: Workbench
}) {
  const widgets = workbench.widgetsOf('toolbar').filter((item) => item.visible)
  if (!widgets.length) return null
  return (
    <div className="lc-toolbar lc-area-visible">
      {SIDES.map((side) => (
        <div key={side} className={`lc-toolbar-${side}`}>
          {widgets
            .filter(({ config }) => (config.align ?? 'left') === side)
            .map((widget) => (
              <WidgetView key={widget.id} widget={widget} />
            ))}
        </div>
      ))}
    </div>
  )
})
