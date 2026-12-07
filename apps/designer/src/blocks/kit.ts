import type { BlockCode } from '@cdlab996/lowcode-plugin-project'
import type { IPublicTypeNodeSchema } from '@cdlab996/lowcode-types'
import type { Runtime } from '../runtime'

export type Locale = 'zh-CN' | 'en-US'

type Props = Record<string, unknown>
type Schema = IPublicTypeNodeSchema
/** A text, an expression (`expression()`) or nodes. */
type Content = string | object | (string | object)[]

export const expression = (value: string) => ({ type: 'JSExpression', value })
const handler = (call: string, param = '') => ({
  type: 'JSFunction',
  value: `function (${param}) {\n  ${call};\n}`,
})
const slot = (value: Schema[], ...params: string[]) => ({
  type: 'JSSlot',
  ...(params.length ? { params } : {}),
  value,
})

export function node(
  componentName: string,
  props: Props,
  children?: Content,
): Schema {
  return {
    componentName,
    props,
    ...(children ? { children } : {}),
  } as Schema
}

/** A node shown when `condition` holds. */
export const when = (condition: string, schema: Schema): Schema => ({
  ...schema,
  condition: expression(condition) as Schema['condition'],
})

/** `'text'` as an expression. */
export const quote = (text: string) =>
  `'${text.replace(/[\\']/g, (char) => `\\${char}`)}'`

interface Field {
  /** Where the value is, in the block's state. */
  path: string
  placeholder?: string
}

export interface Column {
  title: string
  /** The property of a row. */
  field: string
}

/**
 * What the presets are written with: the parts of an insertion called `name`,
 * in the components of the runtime (antd, Element Plus, Element UI) and the
 * language `locale`.
 */
export function createKit(runtime: Runtime, name: string, locale: Locale) {
  const react = runtime === 'react'
  const vue2 = runtime === 'vue2'

  /** A text in the language of the insertion. */
  const t = (zh: string, en: string) => (locale === 'zh-CN' ? zh : en)

  /** The block's state in the block's functions. */
  const own = react ? `state.${name}` : name
  /**
   * A value of the block's state in a node's expression. The React canvas
   * renders the nodes once before it has the state.
   */
  const read = (path: string) =>
    react
      ? `this.state.${name}?.${path.split('.').join('?.')}`
      : `this.${name}.${path}`
  /** A call of a block's function in a node's handler. */
  const call = (fn: string, args = '') => `this.${name}${fn}(${args})`
  /** The same in a node's expression, `initial` without a state. */
  const value = (fn: string, initial: string, rest = '') =>
    react
      ? `this.state.${name} ? ${call(fn)}${rest} : ${initial}`
      : `${call(fn)}${rest}`

  /** The handler of a React control: writes its value into the state. */
  const change = (path: string, value: string, param: string) => {
    const [head, field] = path.split('.')
    return handler(
      call(
        'Update',
        field
          ? `{ ${head}: { ...this.state.${name}.${head}, ${field}: ${value} } }`
          : `{ ${head}: ${value} }`,
      ),
      param,
    )
  }
  const model = (path: string) => ({
    'v-model': expression(`this.${name}.${path}`),
  })

  return {
    t,
    own,
    read,
    call,
    value,

    /** The block's code; its functions call `<name>Update(patch)`. */
    code: (state: string, functions: string[]): BlockCode => ({
      state,
      functions: [
        react
          ? `function ${name}Update(patch) {\n  setState((prev) => ({ ${name}: { ...prev.${name}, ...patch } }));\n}`
          : `function ${name}Update(patch) {\n  Object.assign(${name}, patch);\n}`,
        ...functions,
      ],
    }),

    box: (style: Props, children: Content) => node('div', { style }, children),

    // Element has no headings
    heading: (text: string, style: Props = {}) =>
      react
        ? node(
            'Typography.Title',
            { level: 4, style: { margin: '0', ...style } },
            text,
          )
        : node('h3', {
            children: text,
            style: { fontSize: '20px', fontWeight: 600, margin: '0', ...style },
          }),

    card: (title: string, children: Schema[], style?: Props) =>
      node(
        react ? 'Card' : 'ElCard',
        {
          ...(title ? (react ? { title } : { header: title }) : {}),
          ...(react ? {} : { shadow: 'never' }),
          ...(style ? { style } : {}),
        },
        children,
      ),

    button: (
      text: string,
      onClick: string,
      { primary = false, loading = '', disabled = '' } = {},
    ) =>
      node(
        react ? 'Button' : 'ElButton',
        {
          ...(primary ? { type: 'primary' } : {}),
          ...(loading ? { loading: expression(loading) } : {}),
          ...(disabled ? { disabled: expression(disabled) } : {}),
          onClick: handler(onClick),
        },
        text,
      ),

    alert: (type: 'success' | 'info', text: string | object) =>
      node(react ? 'Alert' : 'ElAlert', {
        type,
        title: text,
        showIcon: true,
        ...(react ? {} : { closable: false }),
      }),

    tag: (type: 'success' | 'warning', text: string) =>
      node(react ? 'Tag' : 'ElTag', react ? { color: type } : { type }, text),

    form: (children: Schema[], inline = false) =>
      node(
        react ? 'Form' : 'ElForm',
        react
          ? {
              layout: inline ? 'inline' : 'vertical',
              ...(inline ? { style: { rowGap: '16px' } } : {}),
            }
          : inline
            ? { inline: true }
            : { labelPosition: 'top' },
        children,
      ),

    /** A labelled control; `invalid` is the condition of its error. */
    field: (
      label: string,
      control: Schema,
      error?: { invalid: string; text: string },
    ) => {
      const message = (other: string) =>
        error &&
        expression(`${error.invalid} ? ${quote(error.text)} : ${other}`)
      return node(
        react ? 'Form.Item' : 'ElFormItem',
        {
          label,
          ...(!error
            ? {}
            : react
              ? {
                  required: true,
                  help: message('undefined'),
                  validateStatus: expression(`${error.invalid} ? 'error' : ''`),
                }
              : { required: true, error: message("''") }),
        },
        [control],
      )
    },

    /** Controls without a label. */
    actions: (children: Schema[]) =>
      node(react ? 'Form.Item' : 'ElFormItem', {}, [
        node(
          'div',
          { style: { display: 'flex', gap: react ? '8px' : '0' } },
          children,
        ),
      ]),

    input: ({ path, placeholder }: Field, password = false) =>
      react
        ? node(password ? 'Input.Password' : 'Input', {
            value: expression(read(path)),
            placeholder,
            onChange: change(path, 'event.target.value', 'event'),
          })
        : node('ElInput', {
            ...model(path),
            placeholder,
            ...(password ? { showPassword: true, type: 'password' } : {}),
          }),

    select: ({ path, placeholder }: Field, options: string[], width: string) =>
      react
        ? node('Select', {
            value: expression(`${read(path)} || undefined`),
            placeholder,
            allowClear: true,
            options: options.map((option) => ({
              label: option,
              value: option,
            })),
            style: { width },
            onChange: change(path, "value ?? ''", 'value'),
          })
        : node(
            'ElSelect',
            { ...model(path), placeholder, clearable: true, style: { width } },
            options.map((option) =>
              node('ElOption', { label: option, value: option }),
            ),
          ),

    checkbox: (path: string, text: string) =>
      react
        ? node(
            'Checkbox',
            {
              checked: expression(`!!${read(path)}`),
              onChange: change(path, 'event.target.checked', 'event'),
            },
            text,
          )
        : node('ElCheckbox', model(path), text),

    /** A table; `actions` gets the expression of a row. */
    table: (
      rows: string,
      columns: Column[],
      actions?: { title: string; width: string; nodes(row: string): Schema[] },
    ) => {
      const rowActions = (row: string) =>
        node(
          'div',
          { style: { display: 'flex', gap: react ? '0' : '12px' } },
          actions?.nodes(row),
        )
      return react
        ? node('Table', {
            rowKey: 'id',
            pagination: false,
            scroll: { x: 'max-content' },
            dataSource: expression(rows),
            columns: [
              ...columns.map(({ title, field }) => ({
                title,
                key: field,
                dataIndex: field,
              })),
              ...(actions
                ? [
                    {
                      title: actions.title,
                      key: 'actions',
                      width: actions.width,
                      render: slot(
                        [rowActions('this.record')],
                        'value',
                        'record',
                        'index',
                      ),
                    },
                  ]
                : []),
            ],
          })
        : node('ElTable', { data: expression(rows) }, [
            ...columns.map(({ title, field }) =>
              node('ElTableColumn', {
                prop: field,
                label: title,
                minWidth: '100px',
              }),
            ),
            ...(actions
              ? [
                  node('ElTableColumn', {
                    label: actions.title,
                    width: actions.width,
                    default: slot([rowActions('this.scope.row')], 'scope'),
                  }),
                ]
              : []),
          ])
    },

    /** A button in a table row; with `confirm`, it asks first. */
    rowButton: (
      text: string,
      onClick: string,
      confirm?: { title: string; ok: string; cancel: string },
    ) => {
      const button = node(
        react ? 'Button' : 'ElButton',
        {
          ...(react
            ? {
                type: 'link',
                size: 'small',
                ...(confirm ? { danger: true } : {}),
              }
            : vue2
              ? { type: 'text' }
              : { link: true, type: confirm ? 'danger' : 'primary' }),
          ...(confirm ? {} : { onClick: handler(onClick) }),
        },
        text,
      )
      if (!confirm) return button
      const { title, ok, cancel } = confirm
      return react
        ? node(
            'Popconfirm',
            {
              title,
              okText: ok,
              cancelText: cancel,
              onConfirm: handler(onClick),
            },
            [button],
          )
        : node('ElPopconfirm', {
            title,
            confirmButtonText: ok,
            cancelButtonText: cancel,
            onConfirm: handler(onClick),
            reference: slot([button]),
          })
    },

    /** Pages of `total` (an expression) rows, the current one at `path`. */
    pagination: (path: string, pageSize: number, total: string) =>
      react
        ? node('Pagination', {
            align: 'end',
            current: expression(read(path)),
            pageSize,
            total: expression(total),
            showSizeChanger: false,
            onChange: change(path, 'page', 'page'),
          })
        : node('ElPagination', {
            background: true,
            layout: 'prev, pager, next',
            'v-model:currentPage': expression(`this.${name}.${path}`),
            pageSize,
            total: expression(total),
            style: {
              display: 'flex',
              justifyContent: 'flex-end',
            },
          }),

    /** A dialog, open when the state's `path` says so. */
    dialog: (
      path: string,
      title: string,
      children: Schema[],
      { ok, cancel, onOk }: { ok: string; cancel: string; onOk: string },
    ) => {
      const close = call('Update', `{ ${path}: false }`)
      if (react) {
        return node(
          'Modal',
          {
            title,
            open: expression(`!!${read(path)}`),
            okText: ok,
            cancelText: cancel,
            onOk: handler(onOk),
            onCancel: handler(close),
          },
          children,
        )
      }
      const button = (text: string, onClick: string, props: Props = {}) =>
        node('ElButton', { ...props, onClick: handler(onClick) }, text)
      return node(
        'ElDialog',
        {
          [vue2 ? 'v-model:visible' : 'v-model']: expression(
            `this.${name}.${path}`,
          ),
          title,
          width: 'min(480px, 92vw)',
          ...(vue2 ? { appendToBody: true } : {}),
          footer: slot([
            button(cancel, close),
            button(ok, onOk, { type: 'primary' }),
          ]),
        },
        children,
      )
    },

    /** Labelled texts. */
    descriptions: (items: [label: string, text: string][]) =>
      react
        ? node('Descriptions', {
            bordered: true,
            column: { xs: 1, md: 2 },
            items: items.map(([label, children], i) => ({
              key: String(i + 1),
              label,
              children,
            })),
          })
        : node(
            'ElDescriptions',
            { border: true, column: 1 },
            items.map(([label, text]) =>
              node('ElDescriptionsItem', { label }, text),
            ),
          ),

    result: (title: string, subTitle: string, extra: Schema[]) =>
      node(react ? 'Result' : 'ElResult', {
        ...(react ? { status: 'success' } : { icon: 'success' }),
        title,
        subTitle,
        extra: slot(extra),
      }),
  }
}

export type Kit = ReturnType<typeof createKit>
