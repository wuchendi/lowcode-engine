import type { IPublicTypeTitleContent } from '@cdlab996/lowcode-types'
import { uniqueId } from '@cdlab996/lowcode-utils'
import type { ReactNode } from 'react'

/** A page of the settings pane, and the one it was opened from. */
export class Stage {
  readonly id = uniqueId('stage')

  previous?: Stage

  private refer?: { stage: Stage; direction: 'right' | 'left' }

  constructor(
    readonly content: ReactNode,
    readonly title?: IPublicTypeTitleContent,
    readonly isRoot = false,
  ) {}

  hasBack(): boolean {
    return !!this.previous && !this.isRoot
  }

  /** The stage this one replaces, and the side it leaves to */
  setRefer(stage: Stage, direction: 'right' | 'left') {
    this.refer = { stage, direction }
  }

  /** Once: the next render has nothing to move. */
  takeRefer() {
    const { refer } = this
    this.refer = undefined
    return refer
  }
}
