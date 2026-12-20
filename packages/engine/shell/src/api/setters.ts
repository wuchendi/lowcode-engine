import type { Setters as InnerSetters } from '@cdlab996/lowcode-engine-core'
import type { Disposables } from '@cdlab996/lowcode-shared'
import type {
  CustomView,
  Setters as PublicSetters,
  Setter,
} from '@cdlab996/lowcode-types'

export class Setters implements PublicSetters {
  constructor(
    private readonly setters: InnerSetters,
    private readonly disposables?: Disposables,
  ) {}

  register = (setters: Setter | Setter[]) => {
    const release = this.setters.register(setters)
    return this.disposables?.add(release) ?? release
  }

  get = (name: string) => this.setters.get(name)

  getAll = () => this.setters.getAll()

  render = (setter: string | CustomView, props: object) =>
    this.setters.render(setter, props)
}
