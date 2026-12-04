import { configure } from 'mobx'
import { observer } from 'mobx-react'

configure({ enforceActions: 'never' })

export type { IReactionDisposer, IReactionOptions, IReactionPublic } from 'mobx'
export * as mobx from 'mobx'
// 常用的直接导出，其他的以 mobx 命名空间导出
export {
  action,
  autorun,
  computed,
  makeAutoObservable,
  makeObservable,
  observable as obx,
  observable,
  observableRef,
  observableShallow,
  observe,
  reaction,
  runInAction,
  untracked,
} from 'mobx'
export { observer }
