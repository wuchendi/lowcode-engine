import { defineSetter } from '@cdlab996/lowcode-engine'
import type { IPublicModelSettingField } from '@cdlab996/lowcode-types'
import { isJSExpression } from '@cdlab996/lowcode-utils'
import React from 'react'
import { intlNode } from '../mixed-setter/locale'

/** Shows the variable a field is bound to; `open` opens the dialog for it. */
export default (open: (field: IPublicModelSettingField) => void) =>
  defineSetter({
    name: 'VariableSetter',
    title: { type: 'i18n', 'zh-CN': '变量输入', 'en-US': 'Variable' },
    valueTypes: ['JSExpression'],
    accepts: isJSExpression,
    recommend: true,
    open,
    component: ({ value, field }) => (
      <a onClick={() => open(field)}>
        {isJSExpression(value)
          ? intlNode('Binded: {expr}', { expr: value.value ?? '-' })
          : intlNode('Variable Binding')}
      </a>
    ),
  })
