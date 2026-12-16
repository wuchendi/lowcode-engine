import type {
  CommandHandlerArgs,
  Commands,
  Dispose,
  ListCommand,
  Command as PublicCommand,
} from '@cdlab996/lowcode-types'
import type { TransactionManager } from '@cdlab996/lowcode-utils'

export interface ICommand extends Command {}

export interface ICommandOptions {
  /** The name of the plugin */
  commandScope?: string
}

export class Command implements Omit<Commands, 'registerCommand'> {
  private commands: Map<string, PublicCommand> = new Map()
  private commandErrors: Function[] = []

  constructor(private readonly transactions: TransactionManager) {}

  registerCommand(command: PublicCommand, options?: ICommandOptions): Dispose {
    if (!options?.commandScope) {
      throw new Error('Only a plugin can register a command.')
    }
    const name = `${options.commandScope}:${command.name}`
    if (this.commands.has(name)) {
      throw new Error(`Command '${command.name}' is already registered.`)
    }
    const registered = { ...command, name }
    this.commands.set(name, registered)
    return () => {
      if (this.commands.get(name) === registered) this.commands.delete(name)
    }
  }

  executeCommand(name: string, args: CommandHandlerArgs): void {
    const command = this.commands.get(name)
    if (!command) {
      throw new Error(`Command '${name}' is not registered.`)
    }
    try {
      command.handler(args)
    } catch (error) {
      if (this.commandErrors && this.commandErrors.length) {
        this.commandErrors.forEach((callback) => callback(name, error))
      } else {
        throw error
      }
    }
  }

  batchExecuteCommand(
    commands: { name: string; args: CommandHandlerArgs }[],
  ): void {
    if (!commands || !commands.length) {
      return
    }
    this.transactions.executeTransaction(() => {
      commands.forEach((command) =>
        this.executeCommand(command.name, command.args),
      )
    })
  }

  listCommands(): ListCommand[] {
    return Array.from(this.commands.values()).map((d) => {
      const result: ListCommand = {
        name: d.name,
      }

      if (d.description) {
        result.description = d.description
      }

      if (d.parameters) {
        result.parameters = d.parameters
      }

      return result
    })
  }

  onCommandError(callback: (name: string, error: Error) => void): Dispose {
    this.commandErrors.push(callback)
    return () => {
      const index = this.commandErrors.indexOf(callback)
      if (index > -1) {
        this.commandErrors.splice(index, 1)
      }
    }
  }
}
