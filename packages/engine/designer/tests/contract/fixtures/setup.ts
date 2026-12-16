import { nextTick } from '@cdlab996/lowcode-shared'
import '../../fixtures/window'
import { createServices } from '@cdlab996/lowcode-engine-core'
import type { ComponentMetadata, RootSchema } from '@cdlab996/lowcode-types'
import { shellModelFactory } from '../../../../engine/src/shell-model-factory'
import { Designer } from '../../../src/designer/designer'

export const componentMetadatas: ComponentMetadata[] = [
  { componentName: 'Page', configure: { component: { isContainer: true } } },
  { componentName: 'Div', configure: { component: { isContainer: true } } },
  { componentName: 'Text', configure: { component: {} } },
  {
    componentName: 'Dialog',
    configure: { component: { isContainer: true, isModal: true } },
  },
]

/** A small page: two containers, a text in the first one and one dialog. */
export function createPageSchema(fileName = 'home'): RootSchema {
  return {
    componentName: 'Page',
    id: 'page',
    fileName,
    props: { title: 'Home' },
    children: [
      {
        componentName: 'Div',
        id: 'left',
        props: { className: 'left' },
        children: [
          { componentName: 'Text', id: 'text', props: { content: 'hello' } },
        ],
      },
      { componentName: 'Div', id: 'right', props: { className: 'right' } },
      {
        componentName: 'Dialog',
        id: 'dialog',
        props: { title: 'Confirm' },
        children: [
          {
            componentName: 'Text',
            id: 'dialogText',
            props: { content: 'ok?' },
          },
        ],
      },
    ],
  }
}

export function createDesigner() {
  const services = createServices()
  const designer = new Designer({ services, shellModelFactory })
  designer.buildComponentMetasMap(componentMetadatas)
  return { services, designer, project: designer.project }
}

/** Ends the active history session, so the next change becomes a new record. */
export async function settleHistory() {
  // The history records a change in a microtask, before the session ends
  await nextTick()
  vi.advanceTimersByTime(1100)
}

/** Decodes the History state bit field (undoable 1, redoable 2, modified 4). */
export function decodeState(state: number) {
  return {
    canUndo: (state & 1) === 1,
    canRedo: (state & 2) === 2,
    modified: (state & 4) === 4,
  }
}
