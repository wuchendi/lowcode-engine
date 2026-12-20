import { isJSExpression } from '@cdlab996/lowcode-protocol'
import type { INode } from '../../document'
import type { EditingTarget, SaveHandler } from './live-editing'

function getText(node: INode, prop: string) {
  const p = node.getProp(prop, false)
  if (!p || p.isUnset()) {
    return null
  }
  let v = p.getValue()
  if (isJSExpression(v)) {
    v = v.mock
  }
  if (v == null) {
    return null
  }
  if (p.type === 'literal') {
    return v
  }
  return Symbol.for('not-literal')
}

/** The prop whose text is all the text of the element clicked */
export function textRule(target: EditingTarget) {
  const { node, event } = target

  const targetElement = event.target as HTMLElement

  if (
    !Array.from(targetElement.childNodes).every(
      (item) => item.nodeType === Node.TEXT_NODE,
    )
  ) {
    return null
  }

  const { innerText } = targetElement
  const propTarget = ['title', 'label', 'text', 'content', 'children'].find(
    (prop) => {
      return equalText(getText(node, prop), innerText)
    },
  )

  if (propTarget) {
    return {
      propElement: targetElement,
      propTarget,
    }
  }
  return null
}

function equalText(v: any, innerText: string) {
  // TODO: enhance compare text logic
  if (typeof v !== 'string') {
    return false
  }
  return v.trim() === innerText
}

/** Edits the mock of an expression */
export const expressionSaveHandler: SaveHandler = {
  condition: (prop) => {
    return prop.type === 'expression'
  },
  onSaveContent: (content, prop) => {
    const v = prop.getValue()
    let data = v
    if (isJSExpression(v)) {
      data = v.mock
    }
    data = content
    if (isJSExpression(v)) {
      prop.setValue({
        type: 'JSExpression',
        value: v.value,
        mock: data,
      })
    } else {
      prop.setValue(data)
    }
  },
}
// TODO:
// Non-text editing
//  i18n data: change the current locale
//  JSExpression: change the mock or open variable binding
