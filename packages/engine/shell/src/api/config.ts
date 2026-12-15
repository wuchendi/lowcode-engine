import type { IEngineConfig } from '@cdlab996/lowcode-engine-core'
import type { Disposables } from '@cdlab996/lowcode-shared'
import type {
  IPublicModelEngineConfig,
  IPublicModelPreference,
  IPublicTypeDisposable,
} from '@cdlab996/lowcode-types'
import { configSymbol } from '../symbols'

export class Config implements IPublicModelEngineConfig {
  private readonly [configSymbol]: IEngineConfig

  constructor(
    innerEngineConfig: IEngineConfig,
    private readonly disposables?: Disposables,
  ) {
    this[configSymbol] = innerEngineConfig
  }

  has(key: string): boolean {
    return this[configSymbol].has(key)
  }

  get(key: string, defaultValue?: any): any {
    return this[configSymbol].get(key, defaultValue)
  }

  set(key: string, value: any): void {
    this[configSymbol].set(key, value)
  }

  setConfig(config: { [key: string]: any }): void {
    this[configSymbol].setConfig(config)
  }

  onceGot(key: string): Promise<any> {
    return this[configSymbol].onceGot(key)
  }

  onGot(key: string, fn: (data: any) => void): IPublicTypeDisposable {
    const off = this[configSymbol].onGot(key, fn)
    return this.disposables?.add(off) ?? off
  }

  getPreference(): IPublicModelPreference {
    return this[configSymbol].getPreference()
  }
}
