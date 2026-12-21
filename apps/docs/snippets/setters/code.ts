import type { FieldConfig } from '@cdlab996/lowcode-types'

// #region slot
export const slot: FieldConfig = {
  name: 'footer',
  title: '页脚',
  setter: {
    componentName: 'SlotSetter',
    initialValue: {
      type: 'JSSlot',
      value: [{ componentName: 'Button', children: '确定' }],
    },
  },
}
// #endregion slot

// #region slot-params
export const slotParams: FieldConfig = {
  name: 'renderItem',
  title: '列表项',
  display: 'block',
  setter: {
    componentName: 'SlotSetter',
    initialValue: { type: 'JSSlot', params: ['item', 'index'], value: [] },
  },
}
// #endregion slot-params

// #region function
export const fn: FieldConfig = {
  name: 'rowKey',
  title: '行的 key',
  setter: {
    componentName: 'FunctionSetter',
    props: { template: 'getRowKey(record) { return record.id }' },
  },
}
// #endregion function

// #region expression
export const expression: FieldConfig = {
  name: 'total',
  title: '总数',
  setter: 'ExpressionSetter',
}
// #endregion expression

// #region variable
export const variable: FieldConfig = {
  name: 'dataSource',
  title: '数据',
  setter: [
    { componentName: 'JsonSetter' },
    { componentName: 'VariableSetter' },
  ],
}
// #endregion variable

// #region mixed
export const mixed: FieldConfig = {
  name: 'width',
  title: '宽度',
  setter: [
    { componentName: 'NumberSetter', title: '像素' },
    { componentName: 'StringSetter', title: '百分比等' },
  ],
}
// #endregion mixed

// #region mixed-condition
export const mixedCondition: FieldConfig = {
  name: 'span',
  title: '栅格',
  setter: [
    {
      componentName: 'NumberSetter',
      title: '固定',
      initialValue: 12,
      condition: (field) => typeof field.getValue() !== 'object',
    },
    {
      componentName: 'ObjectSetter',
      title: '响应式',
      initialValue: { xs: 24, md: 12 },
      props: {
        config: {
          items: [
            { name: 'xs', title: '手机', setter: 'NumberSetter' },
            { name: 'md', title: '桌面', setter: 'NumberSetter' },
          ],
        },
      },
    },
  ],
}
// #endregion mixed-condition
