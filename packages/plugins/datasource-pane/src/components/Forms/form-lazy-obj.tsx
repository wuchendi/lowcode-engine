import { DownOutlined } from '@ant-design/icons'
import { isJSFunction } from '@cdlab996/lowcode-protocol'
import { Button, Dropdown, Form } from 'antd'
import _cloneDeep from 'lodash/cloneDeep'
import React, { useState } from 'react'
import { intl } from '../../locale'
import type { FieldDesc } from '../../utils/form-schema'
import { generateClassName } from '../../utils/misc'
import { RemoveBtn } from './form-lazy-obj-remove-btn'
import { JSFunction } from './jsFunction'

export interface FormLazyObjProps {
  /** The optional fields (handler functions), added one by one. */
  fields: FieldDesc[]
  title?: string
  addText?: string
  disabled?: boolean
}

/** Optional handler fields: only the ones added (or already set) show. */
export function FormLazyObj({
  fields,
  title,
  addText = intl('SelectToAdd'),
  disabled,
}: FormLazyObjProps) {
  const form = Form.useFormInstance()
  const [selected, setSelected] = useState<string[]>(() =>
    fields
      .filter((field) => isJSFunction(form.getFieldValue(field.path)))
      .map((field) => field.path.join('.')),
  )

  const add = (key: string) => {
    const field = fields.find((item) => item.path.join('.') === key)
    if (!field) return
    if (form.getFieldValue(field.path) === undefined) {
      form.setFieldValue(field.path, _cloneDeep(field.default))
    }
    setSelected((keys) => keys.concat(key))
  }

  const remove = (key: string) => {
    form.setFieldValue(key.split('.'), undefined)
    setSelected((keys) => keys.filter((item) => item !== key))
  }

  const rest = fields.filter(
    (field) => !selected.includes(field.path.join('.')),
  )

  return (
    <Form.Item label={title}>
      <div className={generateClassName('form-lazy-obj')}>
        {rest.length > 0 && !disabled && (
          <Dropdown
            menu={{
              items: rest.map((field) => ({
                key: field.path.join('.'),
                label: field.title,
              })),
              onClick: ({ key }) => add(key),
            }}
          >
            <Button>
              {addText} <DownOutlined />
            </Button>
          </Dropdown>
        )}
        {fields
          .filter((field) => selected.includes(field.path.join('.')))
          .map((field) => {
            const key = field.path.join('.')
            return (
              <div
                key={key}
                className={generateClassName('form-lazy-obj-item')}
              >
                <div className={generateClassName('form-lazy-obj-title')}>
                  <span>{field.title}</span>
                  {!disabled && (
                    <RemoveBtn propertyKey={key} onClick={remove} />
                  )}
                </div>
                <Form.Item name={field.path} noStyle>
                  <JSFunction
                    className={generateClassName('form-lazy-obj-editor')}
                  />
                </Form.Item>
              </div>
            )
          })}
      </div>
    </Form.Item>
  )
}
