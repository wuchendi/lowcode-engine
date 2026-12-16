import type { Command, CommandHandlerArgs, Dispose, ListCommand } from '../type'

export interface Commands {
  /**
   * Register a new command and its handler
   */
  registerCommand(command: Command): Dispose

  /**
   * Execute a command by name with the given arguments; the arguments are validated against the command definition
   */
  executeCommand(name: string, args?: CommandHandlerArgs): void

  /**
   * Execute commands in batch; repaints once after all commands finish and records a single history entry
   */
  batchExecuteCommand(
    commands: { name: string; args?: CommandHandlerArgs }[],
  ): void

  /**
   * List all registered commands
   */
  listCommands(): ListCommand[]

  /**
   * Register an error handler callback
   */
  onCommandError(callback: (name: string, error: Error) => void): Dispose
}
