import { configure } from 'mobx'
import { observer } from 'mobx-react'

configure({ enforceActions: 'never' })

export type { IReactionDisposer, IReactionOptions, IReactionPublic } from 'mobx'
export * as mobx from 'mobx'
// Common ones are exported directly, the rest under the mobx namespace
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
