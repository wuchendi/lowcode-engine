// Arguments of a command handler
export interface IPublicTypeCommandHandlerArgs {
  [key: string]: any
}

// A command parameter
export interface IPublicTypeCommandParameter {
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
export interface IPublicTypeCommand {
  /**
   * Command name
   * In the plugin: `name`. To execute: `plugin:name`, after the name of the plugin
   */
  name: string

  /**
   * Command parameters
   */
  parameters?: IPublicTypeCommandParameter[]

  /**
   * Command description
   */
  description?: string

  /**
   * Command handler
   */
  handler: (args: any) => void
}

export interface IPublicTypeListCommand
  extends Pick<IPublicTypeCommand, 'name' | 'description' | 'parameters'> {}
