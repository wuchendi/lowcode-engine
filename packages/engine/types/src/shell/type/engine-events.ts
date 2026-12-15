/** What the code editor adds to the code of a page for a block. */
export interface InsertedBlock {
  /** The document the block is in */
  documentId: string
  /** The name of the block's state entry, which its functions start with */
  name: string
  code: {
    /** Initial value of the state entry, an object literal */
    state: string
    /** Function declarations */
    functions: string[]
  }
}

/**
 * The events of `ctx.events` and what their listeners get, `void` for nothing.
 * Names read `owner:event`. A plugin adds its own by declaration merging:
 *
 * ```ts
 * declare module '@cdlab996/lowcode-types' {
 *   interface EngineEvents {
 *     'todo:done': { id: string }
 *   }
 * }
 * ```
 */
export interface EngineEvents {
  /** Opens the code editor and adds a function to the code of the page */
  'codeEditor:addFunction': {
    functionName: string
    /** Its source, as method shorthand (`name(args) {}`) */
    template?: string
  }
  /** Opens the code editor at a function of the page */
  'codeEditor:showFunction': { functionName: string }
  /** The code of a block is in the saved page; unsaved edits get it too */
  'codeEditor:insertBlock': InsertedBlock

  /** A drag ended, whichever its source; `time` in seconds */
  'outlinePane:dragend': { selected?: string; time: string }
  // What the user does in the outline pane; `selected` names the component
  'outlinePane:select': { selected: string }
  'outlinePane:rename': { selected: string; value: string }
  'outlinePane:expand': { selected: string }
  'outlinePane:collapse': { selected: string }
  'outlinePane:show': { selected: string }
  'outlinePane:hide': { selected: string }
}
