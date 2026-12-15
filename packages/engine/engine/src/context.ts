import { createContext, useContext } from 'react'
import type { Engine } from './create-engine'

/**
 * The engine whose workbench a component is in, for `static contextType`.
 * antd's static calls (`Modal.confirm`) render outside of it.
 */
export const EngineContext = createContext<Engine>(null as never)

/** The engine whose workbench the component is in. */
export function useEngine(): Engine {
  const engine = useContext(EngineContext)
  if (!engine) throw new Error('useEngine() is only for inside a workbench')
  return engine
}
