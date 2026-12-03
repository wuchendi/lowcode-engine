import type { BuiltinSimulatorHost } from '@cdlab996/lowcode-designer'

export function getHost(): BuiltinSimulatorHost {
  return (window as Window & { LCSimulatorHost?: BuiltinSimulatorHost })
    .LCSimulatorHost as BuiltinSimulatorHost
}
