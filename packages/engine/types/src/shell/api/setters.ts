import type { ReactNode } from 'react'
import type {
  IPublicTypeCustomView,
  IPublicTypeDisposable,
  Setter,
} from '../type'

export interface IPublicApiSetters {
  /**
   * Adds setters. One takes the place of another of the same name until it is
   * released.
   */
  register(setters: Setter | Setter[]): IPublicTypeDisposable

  get(name: string): Setter | undefined

  getAll(): Setter[]

  /** Renders a setter, by its name, or the view of a meta. */
  render(setter: string | IPublicTypeCustomView, props: object): ReactNode
}
