// Arguments of a command handler
export interface CommandHandlerArgs {
  [key: string]: any
}

// A command parameter
export interface CommandParameter {
  /**
   * Parameter name
   */
  name: string

  /**
   * Parameter description
   */
  description: string

  /**
   * Parameter default value (optional)
   */
  defaultValue?: any
}

// A single command
export interface Command {
  /**
   * Command name
   * In the plugin: `name`. To execute: `plugin:name`, after the name of the plugin
   */
  name: string

  /**
   * Command parameters
   */
  parameters?: CommandParameter[]

  /**
   * Command description
   */
  description?: string

  /**
   * Command handler
   */
  handler: (args: any) => void
}

export interface ListCommand
  extends Pick<Command, 'name' | 'description' | 'parameters'> {}
