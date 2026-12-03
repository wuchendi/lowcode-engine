import { createContext } from 'react'
import type { BuiltinSimulatorHost } from './host'

export const SimulatorContext = createContext<BuiltinSimulatorHost>({} as any)
