import type {
  IPublicTypeCommand,
  IPublicTypeCommandHandlerArgs,
  IPublicTypeDisposable,
  IPublicTypeListCommand,
} from '../type'

export interface IPublicApiCommand {
  /**
   * Register a new command and its handler
   */
  registerCommand(command: IPublicTypeCommand): IPublicTypeDisposable

  /**
   * Unregister an existing command
   */
  unregisterCommand(name: string): void

  /**
   * Execute a command by name with the given arguments; the arguments are validated against the command definition
   */
  executeCommand(name: string, args?: IPublicTypeCommandHandlerArgs): void

  /**
   * Execute commands in batch; repaints once after all commands finish and records a single history entry
   */
  batchExecuteCommand(
    commands: { name: string; args?: IPublicTypeCommandHandlerArgs }[],
  ): void

  /**
   * List all registered commands
   */
  listCommands(): IPublicTypeListCommand[]

  /**
   * Register an error handler callback
   */
  onCommandError(
    callback: (name: string, error: Error) => void,
  ): IPublicTypeDisposable
}
