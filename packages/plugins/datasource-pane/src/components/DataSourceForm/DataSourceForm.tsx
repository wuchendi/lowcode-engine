import { PlusOutlined } from '@ant-design/icons'
import { isJSExpression } from '@cdlab996/lowcode-protocol'
import type { FormInstance } from 'antd'
import { Button, Form, Input, InputNumber, Select, Space, Switch } from 'antd'
import React, { createRef, PureComponent } from 'react'
import { intl } from '../../locale'
import type { DataSourceFormProps } from '../../types'
import type { FieldDesc } from '../../utils/form-schema'
import {
  deriveFields,
  fromFormValues,
  mergeSchema,
  switchValue,
  toFormValues,
} from '../../utils/form-schema'
import { generateClassName } from '../../utils/misc'
import {
  Code,
  ComponentSwitchBtn,
  FormLazyObj,
  JSFunction,
  LowcodeExpression,
  ParamValue,
} from '../Forms'
import { RemoveBtn } from '../Forms/form-lazy-obj-remove-btn'

/** The control of a field kind (the value and onChange come from Form.Item). */
function control(field: FieldDesc) {
  const props = { ...field.props, disabled: field.readOnly || undefined }
  switch (field.kind) {
    case 'number':
      return <InputNumber {...props} />
    case 'switch':
      return <Switch size="small" {...props} />
    case 'select':
      return <Select options={field.options as never} {...props} />
    case 'jsfunction':
      return <JSFunction {...props} />
    case 'code':
      return <Code {...props} />
    case 'expression':
      return <LowcodeExpression {...props} />
    case 'param-value':
      return <ParamValue {...props} />
    default:
      return <Input {...props} />
  }
}

/** `name: value` rows of params and headers. */
function Rows({ field, disabled }: { field: FieldDesc; disabled?: boolean }) {
  return (
    <Form.List name={field.path}>
      {(rows, { add, remove }) => (
        <div className={generateClassName('array-items')}>
          {rows.map((row) => (
            <Space key={row.key} align="start">
              <Form.Item name={[row.name, 'name']} noStyle>
                <Input placeholder="name" style={{ width: 80 }} />
              </Form.Item>
              <span>:</span>
              <Form.Item name={[row.name, 'value']} noStyle>
                <ParamValue types={['string', 'boolean', 'expression']} />
              </Form.Item>
              {!disabled && (
                <RemoveBtn
                  propertyKey={String(row.name)}
                  onClick={() => remove(row.name)}
                />
              )}
            </Space>
          ))}
          {!disabled && (
            <Button
              icon={<PlusOutlined />}
              onClick={() => add({ name: '', value: '' })}
            >
              {intl('Add')}
            </Button>
          )}
        </div>
      )}
    </Form.List>
  )
}

interface FieldProps {
  field: FieldDesc
  disabled?: boolean
  rules?: object[]
}

/** A field; a switchable one shows an expression editor for an expression. */
function Field({ field, disabled, rules = [] }: FieldProps) {
  const form = Form.useFormInstance()
  const value = Form.useWatch(field.path, form)
  const expression = field.expression && isJSExpression(value)
  const required = field.required
    ? [
        {
          required: true,
          message: intl('FieldRequired', { title: field.title ?? '' }),
        },
      ]
    : []
  const extra = field.expression ? (
    <ComponentSwitchBtn
      active={expression}
      disabled={disabled}
      onClick={() =>
        form.setFieldValue(field.path, switchValue(field.kind, value))
      }
    />
  ) : null
  let content: React.ReactNode
  if (expression) {
    content = (
      <Form.Item name={field.path} noStyle>
        <LowcodeExpression />
      </Form.Item>
    )
  } else if (field.kind === 'params') {
    content = <Rows field={field} disabled={disabled} />
  } else {
    content = (
      <Form.Item
        name={field.path}
        noStyle
        rules={[...required, ...rules]}
        valuePropName={field.kind === 'switch' ? 'checked' : 'value'}
      >
        {control(field)}
      </Form.Item>
    )
  }
  return (
    <Form.Item
      label={field.title}
      // antd's ids of unnamed forms: the path joined with `_`
      htmlFor={field.path.join('_')}
      required={field.required}
      className={generateClassName('form-field')}
    >
      <div className={generateClassName('form-field-row')}>
        <div className={generateClassName('form-field-control')}>{content}</div>
        {extra}
      </div>
    </Form.Item>
  )
}

/**
 * The form of a data source; read only when `readonly`.
 */
export class DataSourceForm extends PureComponent<DataSourceFormProps> {
  private form = createRef<FormInstance>()

  submit = () => {
    const form = this.form.current
    if (!form) return Promise.resolve(null)
    return (
      form
        .validateFields()
        .then(() => fromFormValues(form.getFieldsValue(true)))
        // the form shows what is invalid
        .catch(() => null)
    )
  }

  render() {
    const { dataSourceType, dataSource, dataSourceList = [], mode } = this.props
    const disabled = this.props.readonly
    const schema = mergeSchema(dataSourceType)
    const { fields, lifecycles, lifecyclesTitle } = deriveFields(schema)
    const idRules =
      mode === 'create'
        ? [
            {
              validator: (_: unknown, value: string) =>
                dataSourceList.some((item) => item.id === value)
                  ? Promise.reject(new Error(intl('DataSourceExists')))
                  : Promise.resolve(),
            },
          ]
        : []

    return (
      <div className={generateClassName('create')}>
        <Form
          // a new form for another data source or type
          key={`${dataSourceType.type}:${dataSource?.id ?? ''}`}
          ref={this.form}
          labelCol={{ span: 6 }}
          wrapperCol={{ span: 16 }}
          disabled={disabled}
          initialValues={toFormValues(dataSource, dataSourceType, schema)}
        >
          {fields.map((field) => (
            <Field
              key={field.path.join('.')}
              field={field}
              disabled={disabled}
              rules={field.path.join('.') === 'id' ? idRules : undefined}
            />
          ))}
          {lifecycles.length > 0 && (
            <FormLazyObj
              fields={lifecycles}
              title={lifecyclesTitle}
              disabled={disabled}
            />
          )}
        </Form>
      </div>
    )
  }
}
