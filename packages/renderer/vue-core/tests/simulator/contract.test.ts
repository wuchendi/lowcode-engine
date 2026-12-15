import { describeCanvasRenderer } from '../../../../shared/tests/canvas/renderer-contract'
import { createSimulatorRenderer } from '../../src/simulator/simulator'
import { h, testComponent } from '../helpers/mount-renderer'

describeCanvasRenderer(
  createSimulatorRenderer,
  testComponent({ render: () => h('b', { class: 'lib-box' }) }),
)
