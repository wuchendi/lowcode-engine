import type { ICommand, ICommandOptions } from '@cdlab996/lowcode-engine-core'
import type { Disposables } from '@cdlab996/lowcode-shared'
import type {
  IPublicApiCommand,
  IPublicTypeCommand,
  IPublicTypeCommandHandlerArgs,
  IPublicTypeDisposable,
  IPublicTypeListCommand,
} from '@cdlab996/lowcode-types'
import { commandSymbol } from '../symbols'

const optionsSymbol = Symbol('options')

export class Command implements IPublicApiCommand {
  [commandSymbol]: ICommand;
  [optionsSymbol]?: ICommandOptions

  constructor(
    innerCommand: ICommand,
    options?: ICommandOptions,
    private readonly disposables?: Disposables,
  ) {
    this[commandSymbol] = innerCommand
    this[optionsSymbol] = options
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
    this[commandSymbol].batchExecuteCommand(commands)
  }

  executeCommand(name: string, args: IPublicTypeCommandHandlerArgs): void {
    this[commandSymbol].executeCommand(name, args)
  }

  listCommands(): IPublicTypeListCommand[] {
    return this[commandSymbol].listCommands()
  }

  onCommandError(
    callback: (name: string, error: Error) => void,
  ): IPublicTypeDisposable {
    const off = this[commandSymbol].onCommandError(callback)
    return this.disposables?.add(off) ?? off
  }
}
