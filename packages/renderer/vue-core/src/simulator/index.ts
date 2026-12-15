import { connectCanvas } from '@cdlab996/lowcode-shared/canvas'
import { createSimulatorRenderer } from './simulator'

export type {
  DocumentInstance,
  SimulatorViewLayout,
  VueSimulatorRenderer,
} from './interface'
export { createDocumentInstance, createSimulatorRenderer } from './simulator'

/** Connects the canvas of this frame to the designer (simulator bundles). */
export function connectSimulator(): void {
  connectCanvas(createSimulatorRenderer)
}
