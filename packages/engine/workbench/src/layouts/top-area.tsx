import { EllipsisOutlined } from '@ant-design/icons'
import { observer } from '@cdlab996/lowcode-shared/react'
import { Button, Dropdown } from 'antd'
import classNames from 'classnames'
import type { CSSProperties } from 'react'
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { createPortal } from 'react-dom'
import { WidgetView } from '../components/item-views'
import type { Widget } from '../items'
import type { Workbench } from '../workbench'
import { countVisibleItems } from './top-area-overflow'

const ALIGN_ORDER: Record<string, number> = { left: 0, center: 1, right: 2 }

const alignOf = ({ config }: Widget) => config.align ?? 'right'

/** Width of the "more" trigger until it has been measured */
const DEFAULT_TRIGGER_WIDTH = 32

/**
 * Places the item's content node (a portal host) inside this slot, so the
 * content stays mounted when it moves between the bar and the overflow menu.
 */
function Slot({
  host,
  name,
  className,
  style,
}: {
  host: HTMLElement
  name: string
  className?: string
  style?: CSSProperties
}) {
  const ref = useCallback(
    (el: HTMLDivElement | null) => {
      if (el && host.parentNode !== el) {
        el.appendChild(host)
      }
    },
    [host],
  )
  return (
    <div
      ref={ref}
      data-name={name}
      className={classNames('lc-top-area-item', className)}
      style={style}
    />
  )
}

export const TopArea = observer(function TopArea({
  workbench,
  itemClassName,
  className,
}: {
  workbench: Workbench
  itemClassName?: string
  className?: string
}) {
  const barRef = useRef<HTMLDivElement>(null)
  const hosts = useRef(new Map<string, HTMLElement>())
  const widths = useRef(new Map<string, number>())
  const triggerWidth = useRef(DEFAULT_TRIGGER_WIDTH)
  const [visibleCount, setVisibleCount] = useState(Number.POSITIVE_INFINITY)

  const items = workbench
    .widgetsOf('top')
    .filter((item) => item.visible)
    .sort((a, b) => ALIGN_ORDER[alignOf(a)] - ALIGN_ORDER[alignOf(b)])
  const names = items.map((item) => item.name)
  const namesRef = useRef(names)
  namesRef.current = names

  const hostOf = (name: string) => {
    let host = hosts.current.get(name)
    if (!host) {
      host = document.createElement('div')
      host.className = 'lc-top-area-item-body'
      hosts.current.set(name, host)
    }
    return host
  }

  // Items never measured are shown in the bar first so they can be measured
  const shown = names.every((name) => widths.current.has(name))
    ? Math.min(visibleCount, items.length)
    : items.length
  const visible = items.slice(0, shown)
  const overflowed = items.slice(shown)

  const measure = useCallback(() => {
    const bar = barRef.current
    if (!bar) {
      return
    }
    for (const slot of bar.querySelectorAll<HTMLElement>(
      ':scope > .lc-top-area-item',
    )) {
      widths.current.set(
        slot.dataset.name as string,
        slot.getBoundingClientRect().width,
      )
    }
    const more = bar.querySelector<HTMLElement>(':scope > .lc-top-area-more')
    if (more) {
      triggerWidth.current = more.getBoundingClientRect().width
    }
    const style = getComputedStyle(bar)
    setVisibleCount(
      countVisibleItems({
        widths: namesRef.current.map((name) => widths.current.get(name) ?? 0),
        available:
          bar.clientWidth -
          (Number.parseFloat(style.paddingLeft) || 0) -
          (Number.parseFloat(style.paddingRight) || 0),
        triggerWidth: triggerWidth.current,
        gap: Number.parseFloat(style.columnGap),
      }),
    )
  }, [])

  const key = names.join('\n')
  // Re-measure and re-observe whenever the item set or the split changes
  useLayoutEffect(() => {
    const bar = barRef.current
    if (!bar) {
      return
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(bar)
    for (const slot of bar.querySelectorAll(':scope > .lc-top-area-item')) {
      observer.observe(slot)
    }
    return () => observer.disconnect()
  }, [measure, key, shown])

  // Drop the hosts of removed items
  useEffect(() => {
    for (const name of hosts.current.keys()) {
      if (!namesRef.current.includes(name)) {
        hosts.current.delete(name)
        widths.current.delete(name)
      }
    }
  }, [key])

  if (!items.length) {
    return null
  }

  // Auto margins keep the left / center / right grouping: the center group
  // is centered in the free space and the right group sits at the end
  // (the items are sorted by align, so the center ones are contiguous)
  const firstCenter = visible.findIndex((item) => alignOf(item) === 'center')
  const lastCenter =
    firstCenter +
    visible.filter((item) => alignOf(item) === 'center').length -
    1
  const firstRight = visible.findIndex((item) => alignOf(item) === 'right')
  const pushed = firstCenter >= 0 ? firstCenter : firstRight

  return (
    <div
      ref={barRef}
      className={classNames(
        className,
        'lc-top-area engine-actionpane lc-area-visible',
      )}
    >
      {visible.map((item, i) => (
        <Slot
          key={item.name}
          name={item.name}
          host={hostOf(item.name)}
          className={itemClassName}
          style={{
            marginLeft: i === pushed ? 'auto' : undefined,
            marginRight: i === lastCenter ? 'auto' : undefined,
          }}
        />
      ))}
      {overflowed.length > 0 && (
        <Dropdown
          trigger={['click']}
          placement="bottomRight"
          popupRender={() => (
            <div className="lc-top-area-menu">
              {overflowed.map((item) => (
                <Slot
                  key={item.name}
                  name={item.name}
                  host={hostOf(item.name)}
                  className={itemClassName}
                />
              ))}
            </div>
          )}
        >
          <Button
            className="lc-top-area-more"
            type="text"
            aria-label="more"
            icon={<EllipsisOutlined />}
            style={{ marginLeft: pushed < 0 ? 'auto' : undefined }}
          />
        </Dropdown>
      )}
      {items.map((item) =>
        createPortal(
          <WidgetView widget={item} />,
          hostOf(item.name),
          item.name,
        ),
      )}
    </div>
  )
})
