import type { Disposables } from '@cdlab996/lowcode-shared'
import type {
  Workbench as PublicWorkbench,
  WorkbenchItemConfig,
} from '@cdlab996/lowcode-types'
import type { Workbench as InnerWorkbench } from '@cdlab996/lowcode-workbench'
import { WorkbenchItem } from '../model/workbench-item'
import { workbenchSymbol } from '../symbols'

export class Workbench implements PublicWorkbench {
  private readonly [workbenchSymbol]: InnerWorkbench

  constructor(
    workbench: InnerWorkbench,
    private readonly disposables?: Disposables,
  ) {
    this[workbenchSymbol] = workbench
  }

  add(config: WorkbenchItemConfig): WorkbenchItem {
    const item = this[workbenchSymbol].add(config)
    this.disposables?.add(() => item.remove())
    return new WorkbenchItem(item, this.disposables)
  }

  get(name: string): WorkbenchItem | undefined {
    const item = this[workbenchSymbol].get(name)
    return item && new WorkbenchItem(item, this.disposables)
  }
}
