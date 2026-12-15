import type { ComponentType } from 'react'
import type { BuiltinSimulatorHost } from '../../builtin-simulator/host'
import type { Designer } from '../../designer'

export type BemToolsData = {
  name: string
  item: ComponentType<{ host: BuiltinSimulatorHost }>
}

export class BemToolsManager {
  private designer: Designer

  private toolsContainer: BemToolsData[] = []

  constructor(designer: Designer) {
    this.designer = designer
  }

  addBemTools(toolsData: BemToolsData) {
    const found = this.toolsContainer.find(
      (item) => item.name === toolsData.name,
    )
    if (found) throw new Error(`${toolsData.name} already exists`)

    this.toolsContainer.push(toolsData)
  }

  removeBemTools(name: string) {
    const index = this.toolsContainer.findIndex((item) => item.name === name)
    if (index !== -1) {
      this.toolsContainer.splice(index, 1)
    }
  }

  getAllBemTools() {
    return this.toolsContainer
  }
}
