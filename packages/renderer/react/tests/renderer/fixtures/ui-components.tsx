import type { ReactNode } from 'react'
import { forwardRef } from 'react'

/**
 * Stand-ins of the UI components the test schemas use (Box, Form, Table,
 * ...): the renderer's output does not depend on a component library. They
 * pass every prop the renderer gives them on to their element, so the
 * snapshots show those props.
 */
function stub(name: string, tag: 'div' | 'input' | 'button' = 'div') {
  const Stub = forwardRef<HTMLElement, Record<string, any>>(
    ({ children, _leaf, ...rest }, ref) => {
      const Tag = tag as any
      return tag === 'input' ? (
        <Tag ref={ref} data-component={name} readOnly {...rest} />
      ) : (
        <Tag ref={ref} data-component={name} {...rest}>
          {children as ReactNode}
        </Tag>
      )
    },
  )
  Stub.displayName = name
  return Stub
}

const Breadcrumb = Object.assign(stub('Breadcrumb'), {
  Item: stub('Breadcrumb.Item'),
})
const Form = Object.assign(stub('Form'), { Item: stub('Form.Item') })
const Button = Object.assign(stub('Button', 'button'), {
  Group: stub('Button.Group'),
})

export const uiComponents = {
  Box: stub('Box'),
  Breadcrumb,
  'Breadcrumb.Item': Breadcrumb.Item,
  Form,
  'Form.Item': Form.Item,
  Select: stub('Select'),
  Input: stub('Input', 'input'),
  Button,
  'Button.Group': Button.Group,
  Table: stub('Table'),
  Pagination: stub('Pagination'),
  Dialog: stub('Dialog'),
}
