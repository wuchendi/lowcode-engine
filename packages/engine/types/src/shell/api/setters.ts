import type { ReactNode } from 'react'
import type { CustomView, Dispose, Setter } from '../type'

export interface Setters {
  /**
   * Adds setters. One takes the place of another of the same name until it is
   * released.
   */
  register(setters: Setter | Setter[]): Dispose

  get(name: string): Setter | undefined

  getAll(): Setter[]

  /** Renders a setter, by its name, or the view of a meta. */
  render(setter: string | CustomView, props: object): ReactNode
}
