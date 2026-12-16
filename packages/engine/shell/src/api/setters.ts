import type { ISetters } from '@cdlab996/lowcode-engine-core'
import type { Disposables } from '@cdlab996/lowcode-shared'
import type {
  IPublicApiSetters,
  IPublicTypeCustomView,
  Setter,
} from '@cdlab996/lowcode-types'

export class Setters implements IPublicApiSetters {
  constructor(
    private readonly setters: ISetters,
    private readonly disposables?: Disposables,
  ) {}

  register = (setters: Setter | Setter[]) => {
    const release = this.setters.register(setters)
    return this.disposables?.add(release) ?? release
  }

  get = (name: string) => this.setters.get(name)

  getAll = () => this.setters.getAll()

  render = (setter: string | IPublicTypeCustomView, props: object) =>
    this.setters.render(setter, props)
}
