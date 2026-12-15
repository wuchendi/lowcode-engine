import type { CanvasRenderer } from '@cdlab996/lowcode-shared/canvas'
import type { IPublicModelSimulatorRender } from '@cdlab996/lowcode-types'
import { simulatorRenderSymbol } from '../symbols'

export class SimulatorRender implements IPublicModelSimulatorRender {
  private readonly [simulatorRenderSymbol]: CanvasRenderer

  constructor(simulatorRender: CanvasRenderer) {
    this[simulatorRenderSymbol] = simulatorRender
  }

  static create(simulatorRender: CanvasRenderer): IPublicModelSimulatorRender {
    return new SimulatorRender(simulatorRender)
  }

  get components() {
    return this[simulatorRenderSymbol].components
  }

  rerender() {
    return this[simulatorRenderSymbol].rerender()
  }
}
