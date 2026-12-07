/** A Monaco with what the editor component uses: models, editors, undo. */
export function createFakeMonaco() {
  const models: FakeModel[] = []
  const editors: FakeEditor[] = []

  class FakeModel {
    undoStack: string[] = []
    redoStack: string[] = []
    listeners = new Set<() => void>()
    constructor(
      public text: string,
      public language: string,
    ) {
      models.push(this)
    }
    getValue() {
      return this.text
    }
    /** Like Monaco's: drops the undo stack. */
    setValue(text: string) {
      this.undoStack = []
      this.redoStack = []
      this.change(text)
    }
    /** Like Monaco's: line ends become those of the model. */
    edit(text: string) {
      this.undoStack.push(this.text)
      this.redoStack = []
      this.change(text.replace(/\r\n/g, '\n'))
    }
    undo() {
      const text = this.undoStack.pop()
      if (text === undefined) return
      this.redoStack.push(this.text)
      this.change(text)
    }
    redo() {
      const text = this.redoStack.pop()
      if (text === undefined) return
      this.undoStack.push(this.text)
      this.change(text)
    }
    change(text: string) {
      this.text = text
      for (const listener of [...this.listeners]) listener()
    }
    getFullModelRange() {
      return {}
    }
    isDisposed() {
      return !models.includes(this)
    }
    dispose() {
      if (this.isDisposed()) throw new Error('model disposed twice')
      models.splice(models.indexOf(this), 1)
    }
  }

  class FakeEditor {
    model: FakeModel | null = null
    disposed = false
    listeners = new Set<() => void>()
    constructor(public options: { readOnly?: boolean }) {
      editors.push(this)
    }
    emit = () => {
      for (const listener of [...this.listeners]) listener()
    }
    getModel() {
      return this.model
    }
    setModel(model: FakeModel | null) {
      if (model?.isDisposed()) throw new Error('setModel: disposed model')
      this.model?.listeners.delete(this.emit)
      this.model = model
      model?.listeners.add(this.emit)
    }
    getValue() {
      return this.model?.getValue() ?? ''
    }
    setValue(text: string) {
      this.model?.setValue(text)
    }
    getOption() {
      return !!this.options.readOnly
    }
    executeEdits(_source: string, [edit]: { text: string }[]) {
      this.model?.edit(edit.text)
    }
    pushUndoStop() {}
    onDidFocusEditorText() {}
    onDidBlurEditorText() {}
    onDidChangeModelContent(listener: () => void) {
      this.listeners.add(listener)
      return { dispose: () => this.listeners.delete(listener) }
    }
    dispose() {
      this.setModel(null)
      this.disposed = true
    }
  }

  class FakeDiffEditor {
    model: { original: FakeModel; modified: FakeModel } | null = null
    side = new FakeEditor({})
    getModel() {
      return this.model
    }
    setModel(model: { original: FakeModel; modified: FakeModel }) {
      this.model = model
      this.side.setModel(model.modified)
    }
    getModifiedEditor() {
      return this.side
    }
    dispose() {
      this.side.dispose()
      this.model = null
    }
  }

  const monaco = {
    editor: {
      EditorOption: { readOnly: 0 },
      createModel: (text: string, language: string) =>
        new FakeModel(text, language),
      create: (_container: unknown, options: { readOnly?: boolean }) =>
        new FakeEditor(options),
      createDiffEditor: () => new FakeDiffEditor(),
      setModelLanguage: (model: FakeModel, language: string) => {
        model.language = language
      },
      setTheme() {},
    },
  }
  return { monaco, models, editors }
}
