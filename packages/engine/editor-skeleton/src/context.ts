import { createContext } from 'react'
import type { ISkeleton } from './skeleton'

export const SkeletonContext = createContext<ISkeleton>({} as any)
