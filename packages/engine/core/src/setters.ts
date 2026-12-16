import type {
  IPublicApiSetters,
  IPublicTypeCustomView,
  IPublicTypeDisposable,
  Setter,
} from '@cdlab996/lowcode-types'
import { createContent } from '@cdlab996/lowcode-utils'

/** A setter with the types of its values and props. */
export const defineSetter = <T, P extends object = {}>(
  setter: Setter<T, P>,
): Setter<T, P> => setter

export interface ISetters extends IPublicApiSetters {}

export class Setters implements ISetters {
  /** The registrations of each name: the last one counts */
  private readonly registered = new Map<string, Setter[]>()

  register = (setters: Setter | Setter[]): IPublicTypeDisposable => {
    // Copies, as one setter can be registered twice
    const own = [setters].flat().map((setter) => ({ ...setter }))
    for (const setter of own) {
      const all = this.registered.get(setter.name)
      if (all) all.push(setter)
      else this.registered.set(setter.name, [setter])
    }
    return () => {
      for (const setter of own) {
        const all = this.registered.get(setter.name)
        const index = all?.indexOf(setter) ?? -1
        if (index > -1) all!.splice(index, 1)
        if (all?.length === 0) this.registered.delete(setter.name)
      }
    }
  }

  get = (name: string): Setter | undefined =>
    this.registered.get(name)?.slice(-1)[0]

  getAll = (): Setter[] =>
    [...this.registered.keys()].map((name) => this.get(name)!)

  render = (setter: string | IPublicTypeCustomView, props: object) => {
    if (typeof setter !== 'string') return createContent(setter, { ...props })
    const registered = this.get(setter)
    if (!registered) return null
    return createContent(registered.component, {
      ...registered.defaultProps,
      ...props,
    })
  }
}
