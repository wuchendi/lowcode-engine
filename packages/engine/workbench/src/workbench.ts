import type {
  EngineConfig,
  EventBus,
  FocusTracker,
} from '@cdlab996/lowcode-engine-core'
import {
  ConfigToken,
  EventsToken,
  FocusToken,
} from '@cdlab996/lowcode-engine-core'
import type { Container } from '@cdlab996/lowcode-shared'
import { createToken } from '@cdlab996/lowcode-shared'
import type {
  WorkbenchArea,
  WorkbenchItemConfig,
} from '@cdlab996/lowcode-types'
import { shallowReactive } from '@vue/reactivity'
import { Panel, Widget } from './items'
import type { Stage } from './stage'

/** What each area takes */
const AREAS: Record<WorkbenchArea, WorkbenchItemConfig['type'][]> = {
  top: ['widget'],
  subTop: ['widget'],
  toolbar: ['widget'],
  left: ['widget', 'panel'],
  main: ['widget'],
  bottom: ['panel'],
  right: ['panel'],
}

export const WorkbenchToken = createToken<Workbench>('workbench')

/** What is in the workbench and what of it is open. */
export class Workbench {
  readonly items: (Widget | Panel)[] = shallowReactive([])

  /** The fields that open a page of the settings pane, by name */
  readonly stages = new Map<string, Stage>()

  readonly config: EngineConfig

  readonly events: EventBus

  readonly focusTracker: FocusTracker

  constructor(readonly services: Container) {
    this.config = services.get(ConfigToken)
    this.events = services.get(EventsToken)
    this.focusTracker = services.get(FocusToken)
  }

  add(config: WorkbenchItemConfig): Widget | Panel {
    const { type, name, area } = config
    if (!AREAS[area]?.includes(type)) {
      throw new Error(
        `The ${type} "${name}" cannot be in the area "${area}": ${Object.keys(
          AREAS,
        )
          .filter((key) => AREAS[key as WorkbenchArea].includes(type))
          .join(', ')}`,
      )
    }
    if (this.get(name)) {
      throw new Error(`"${name}" is in the workbench already`)
    }
    const item =
      config.type === 'panel'
        ? new Panel(this, config)
        : new Widget(this, config)
    this.items.push(item)
    if (config.type === 'panel' && (config.open ?? area === 'right')) {
      item.show()
    }
    return item
  }

  get(name: string): Widget | Panel | undefined {
    return this.items.find((item) => item.name === name)
  }

  /** The items of an area by their `index`, those of one index as added. */
  itemsOf(area: WorkbenchArea): (Widget | Panel)[] {
    return this.items
      .filter((item) => item.area === area)
      .sort((a, b) => (a.config.index ?? 0) - (b.config.index ?? 0))
  }

  widgetsOf(area: WorkbenchArea): Widget[] {
    return this.itemsOf(area).filter((item) => item instanceof Widget)
  }

  panelsOf(area: WorkbenchArea): Panel[] {
    return this.itemsOf(area).filter((item) => item instanceof Panel)
  }

  /** The open panel at the left, if it is pinned, or floats. */
  openLeftPanel(pinned: boolean): Panel | undefined {
    return this.panelsOf('left').find(
      (panel) => panel.visible && panel.pinned === pinned,
    )
  }
}
