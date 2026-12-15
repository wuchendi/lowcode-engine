import type { ICommand, ICommandOptions } from '@cdlab996/lowcode-engine-core'
import type { Disposables } from '@cdlab996/lowcode-shared'
import type {
  IPublicApiCommand,
  IPublicModelPluginContext,
  IPublicTypeCommand,
  IPublicTypeCommandHandlerArgs,
  IPublicTypeDisposable,
  IPublicTypeListCommand,
} from '@cdlab996/lowcode-types'
import { commandSymbol, pluginContextSymbol } from '../symbols'

const optionsSymbol = Symbol('options')

export class Command implements IPublicApiCommand {
  [commandSymbol]: ICommand;
  [optionsSymbol]?: ICommandOptions;
  [pluginContextSymbol]?: IPublicModelPluginContext

  constructor(
    innerCommand: ICommand,
    pluginContext?: IPublicModelPluginContext,
    options?: ICommandOptions,
    private readonly disposables?: Disposables,
  ) {
    this[commandSymbol] = innerCommand
    this[optionsSymbol] = options
    this[pluginContextSymbol] = pluginContext
  }

  registerCommand(command: IPublicTypeCommand): IPublicTypeDisposable {
    const unregister = this[commandSymbol].registerCommand(
      command,
      this[optionsSymbol],
    )
    return this.disposables?.add(unregister) ?? unregister
  }

  batchExecuteCommand(
    commands: { name: string; args: IPublicTypeCommandHandlerArgs }[],
  ): void {
    this[commandSymbol].batchExecuteCommand(
      commands,
      this[pluginContextSymbol]!,
    )
  }

  executeCommand(name: string, args: IPublicTypeCommandHandlerArgs): void {
    this[commandSymbol].executeCommand(name, args)
  }

  listCommands(): IPublicTypeListCommand[] {
    return this[commandSymbol].listCommands()
  }

  unregisterCommand(name: string): void {
    this[commandSymbol].unregisterCommand(name)
  }

  onCommandError(
    callback: (name: string, error: Error) => void,
  ): IPublicTypeDisposable {
    const off = this[commandSymbol].onCommandError(callback)
    return this.disposables?.add(off) ?? off
  }
}
