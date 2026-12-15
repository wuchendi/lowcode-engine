import { describeCanvasRenderer } from '../../../../shared/tests/canvas/renderer-contract'
import { SimulatorRendererContainer } from '../../src/simulator/renderer'

describeCanvasRenderer(
  (host) => new SimulatorRendererContainer(host),
  () => <b className="lib-box" />,
)
