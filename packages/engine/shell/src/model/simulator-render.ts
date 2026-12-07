import type { BuiltinSimulatorRenderer } from '@cdlab996/lowcode-designer'
import type { IPublicModelSimulatorRender } from '@cdlab996/lowcode-types'
import { simulatorRenderSymbol } from '../symbols'

export class SimulatorRender implements IPublicModelSimulatorRender {
  private readonly [simulatorRenderSymbol]: BuiltinSimulatorRenderer

  constructor(simulatorRender: BuiltinSimulatorRenderer) {
    this[simulatorRenderSymbol] = simulatorRender
  }

  static create(
    simulatorRender: BuiltinSimulatorRenderer,
  ): IPublicModelSimulatorRender {
    return new SimulatorRender(simulatorRender)
  }

  get components() {
    return this[simulatorRenderSymbol].components
  }

  rerender() {
    return this[simulatorRenderSymbol].rerender()
  }
}
