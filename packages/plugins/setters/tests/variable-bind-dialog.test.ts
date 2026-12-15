// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest'

vi.mock('@cdlab996/lowcode-engine', async () => {
  const { engineMock } = await import('./engine-mock')
  return engineMock()
})
vi.mock('@cdlab996/lowcode-plugin-base-monaco-editor', () => ({
  default: () => null,
}))

const { default: VariableBindDialog } = await import(
  '../src/plugin/plugin-variable-bind-dialog'
)

function openOn(value: unknown) {
  const dialog: any = new VariableBindDialog({ config: {} } as never)
  dialog.setState = (state: object, done?: () => void) => {
    dialog.state = { ...dialog.state, ...state }
    done?.()
  }
  const field = { getValue: () => value, setValue: vi.fn() }
  dialog.state.field = field
  dialog.initCode()
  return { dialog, field }
}

describe('VariableBindDialog', () => {
  it.each([
    ['a list', [{ a: 1 }]],
    ['an object', { value: 'x', a: 1 }],
    ['a string', 'x'],
  ])('keeps %s as the literal of the expression', (_, value) => {
    const { dialog, field } = openOn(value)
    expect(dialog.state.jsCode).toBe('')
    dialog.updateCode('this.a')
    dialog.onOk()
    expect(field.setValue).toHaveBeenCalledWith({
      type: 'JSExpression',
      value: 'this.a',
      mock: value,
    })
  })

  it('restores the literal, and writes nothing when not bound', () => {
    const bound = openOn({ type: 'JSExpression', value: 'a', mock: { b: 1 } })
    bound.dialog.removeTheBinding()
    expect(bound.field.setValue).toHaveBeenCalledWith({ b: 1 })
    const literal = openOn({ b: 1 })
    literal.dialog.removeTheBinding()
    literal.dialog.closeDialog()
    expect(literal.field.setValue).not.toHaveBeenCalled()
  })
})
