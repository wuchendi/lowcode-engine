import type { Level } from '@cdlab996/lowcode-utils'
import { Logger } from '@cdlab996/lowcode-utils'

export { Logger }

export function getLogger(config: { level: Level; bizName: string }): Logger {
  return new Logger(config)
}
