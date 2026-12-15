import type { IPublicModelSettingField } from '@cdlab996/lowcode-types'

/** A function to bind, chosen in the dialog. */
export interface EventBinding {
  /** The method that is called, or the proposed name of a new one */
  functionName: string
  /** What it gets after the arguments, a list of expressions */
  paramStr?: string | null
  /** Whether a method is bound already */
  isEdit: boolean
  /** The code of a new method; `${extParams}` stands for its extra parameters */
  template?: string
  onBind(functionName: string, paramStr?: string): void
}

declare module '@cdlab996/lowcode-types' {
  interface EngineEvents {
    /** Opens the dialog that binds a method of the page */
    'eventBindDialog:open': EventBinding
    /** Opens the dialog that binds the prop of a field to a variable */
    'variableBindDialog:open': { field: IPublicModelSettingField }
  }
}
