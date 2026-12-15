import {
  createStubDocument,
  createStubHost,
} from '../../../../../shared/tests/canvas/stub-host'
import { SimulatorRendererContainer } from '../../../src/simulator/renderer'
import { uiComponents } from '../../renderer/fixtures/ui-components'
import defaultSchema from '../schema/basic'
import { Page } from './components'

/** The document of the canvas; `update` changes its schema. */
export const doc = createStubDocument({
  id: '1',
  fileName: '',
  schema: defaultSchema as any,
})

export const host = createStubHost({
  documents: [doc],
  currentDocument: doc,
  componentsMap: { ...uiComponents, Page },
})

export const rendererContainer = new SimulatorRendererContainer(host)
