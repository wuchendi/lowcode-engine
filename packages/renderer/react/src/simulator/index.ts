import { connectCanvas } from '@cdlab996/lowcode-shared/canvas'
import { SimulatorRendererContainer } from './renderer'

connectCanvas((host) => new SimulatorRendererContainer(host))

export { SimulatorRendererContainer }
