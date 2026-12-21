import type { Engine } from '@cdlab996/lowcode-engine'
import { definePlugin } from '@cdlab996/lowcode-engine'

declare const engine: Engine

// #region manage
const Counter = definePlugin({
  name: 'counter',
  setup() {
    let count = 0
    return { next: () => ++count }
  },
})

await engine.plugins.register(Counter)
engine.plugins.get(Counter)?.next() // 1
engine.plugins.delete('counter') // true
// #endregion manage
