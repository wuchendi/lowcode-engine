import type {
  ICommandOptions,
  Command as InnerCommand,
} from '@cdlab996/lowcode-engine-core'
import type { Disposables } from '@cdlab996/lowcode-shared'
import type {
  CommandHandlerArgs,
  Commands,
  Dispose,
  ListCommand,
  Command as PublicCommand,
} from '@cdlab996/lowcode-types'
import { commandSymbol } from '../symbols'

const optionsSymbol = Symbol('options')

export class Command implements Commands {
  [commandSymbol]: InnerCommand;
  [optionsSymbol]?: ICommandOptions

  constructor(
    innerCommand: InnerCommand,
    options?: ICommandOptions,
    private readonly disposables?: Disposables,
  ) {
    this[commandSymbol] = innerCommand
    this[optionsSymbol] = options
  }

  registerCommand(command: PublicCommand): Dispose {
    const unregister = this[commandSymbol].registerCommand(
      command,
      this[optionsSymbol],
    )
    return this.disposables?.add(unregister) ?? unregister
  }

  batchExecuteCommand(
    commands: { name: string; args: CommandHandlerArgs }[],
  ): void {
    this[commandSymbol].batchExecuteCommand(commands)
  }

  executeCommand(name: string, args: CommandHandlerArgs): void {
    this[commandSymbol].executeCommand(name, args)
  }

  listCommands(): ListCommand[] {
    return this[commandSymbol].listCommands()
  }

  onCommandError(callback: (name: string, error: Error) => void): Dispose {
    const off = this[commandSymbol].onCommandError(callback)
    return this.disposables?.add(off) ?? off
  }
}
