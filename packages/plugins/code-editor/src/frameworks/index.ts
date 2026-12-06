import { react } from './react'
import type { Framework, FrameworkName } from './types'
import { vue } from './vue'

export type {
  BlockCode,
  Framework,
  FrameworkName,
  SourceResult,
} from './types'

export function getFramework(name: FrameworkName): Framework {
  return name === 'react' ? react : vue(name === 'vue2' ? 2 : 3)
}
