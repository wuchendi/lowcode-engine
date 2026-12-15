import type {
  IPublicApiCommand,
  IPublicModelPluginContext,
  IPublicTypeCommand,
  IPublicTypeCommandHandlerArgs,
  IPublicTypeDisposable,
  IPublicTypeListCommand,
} from '@cdlab996/lowcode-types'
import { IPublicEnumTransitionType } from '@cdlab996/lowcode-types'
export interface ICommand extends Command {}

export interface ICommandOptions {
  /** The name of the plugin */
  commandScope?: string
}

export class Command
  implements Omit<IPublicApiCommand, 'registerCommand' | 'batchExecuteCommand'>
{
  private commands: Map<string, IPublicTypeCommand> = new Map()
  private commandErrors: Function[] = []

  registerCommand(
    command: IPublicTypeCommand,
    options?: ICommandOptions,
  ): IPublicTypeDisposable {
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

  unregisterCommand(name: string): void {
    if (!this.commands.has(name)) {
      throw new Error(`Command '${name}' is not registered.`)
    }
    this.commands.delete(name)
  }

  executeCommand(name: string, args: IPublicTypeCommandHandlerArgs): void {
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
    commands: { name: string; args: IPublicTypeCommandHandlerArgs }[],
    pluginContext: IPublicModelPluginContext,
  ): void {
    if (!commands || !commands.length) {
      return
    }
    pluginContext.common.utils.executeTransaction(() => {
      commands.forEach((command) =>
        this.executeCommand(command.name, command.args),
      )
    }, IPublicEnumTransitionType.REPAINT)
  }

  listCommands(): IPublicTypeListCommand[] {
    return Array.from(this.commands.values()).map((d) => {
      const result: IPublicTypeListCommand = {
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

  onCommandError(
    callback: (name: string, error: Error) => void,
  ): IPublicTypeDisposable {
    this.commandErrors.push(callback)
    return () => {
      const index = this.commandErrors.indexOf(callback)
      if (index > -1) {
        this.commandErrors.splice(index, 1)
      }
    }
  }
}
