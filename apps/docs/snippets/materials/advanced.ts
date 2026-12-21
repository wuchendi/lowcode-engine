import type { Configure, FieldConfig } from '@cdlab996/lowcode-types'

// #region group
export const group: FieldConfig = {
  type: 'group',
  name: 'appearance',
  title: '外观',
  display: 'accordion',
  items: [
    { name: 'color', title: '颜色', setter: 'ColorSetter' },
    { name: 'round', title: '圆角', setter: 'BoolSetter' },
  ],
}
// #endregion group

// #region condition
export const fields: FieldConfig[] = [
  { name: 'closable', title: '可以关闭', setter: 'BoolSetter' },
  {
    name: 'closeText',
    title: '关闭按钮的文字',
    setter: 'StringSetter',
    // 打开“可以关闭”之后才显示
    condition: (target) => target.top.getPropValue('closable') === true,
  },
]
// #endregion condition

// #region on-change
export const mode: FieldConfig = {
  name: 'mode',
  title: '模式',
  setter: {
    componentName: 'RadioGroupSetter',
    props: {
      options: [
        { title: '单选', value: 'single' },
        { title: '多选', value: 'multiple' },
      ],
    },
  },
  onChange: (_value, field) => {
    // 单选和多选的值类型不同，切换后清掉
    field.top.clearPropValue('value')
  },
}
// #endregion on-change

// #region range
export const range: FieldConfig = {
  // 不对应真正的属性，“!”开头的名字不会导出
  name: '!period',
  title: '有效期',
  display: 'block',
  setter: {
    componentName: 'DateRangeSetter',
    props: { format: 'YYYY-MM-DD' },
  },
  getValue: (target) => {
    const start = target.top.getPropValue('start')
    const end = target.top.getPropValue('end')
    return start && end ? [start, end] : undefined
  },
  setValue: (target, value) => {
    target.top.setPropValue('start', value?.[0])
    target.top.setPropValue('end', value?.[1])
  },
}
// #endregion range

// #region advanced
export const tabs: Configure = {
  component: {
    isContainer: true,
    nestingRule: { childWhitelist: ['TabPane'] },
  },
  advanced: {
    // 拖进来、自己又没有子节点时，加上两页
    initialChildren: [
      { componentName: 'TabPane', props: { title: '标签一' } },
      { componentName: 'TabPane', props: { title: '标签二' } },
    ],
    callbacks: {
      // 至少留一页
      onNodeRemove: (_removed, tabs) => {
        const doc = tabs?.document
        if (!tabs || !doc || tabs.children?.size) return
        const pane = doc.createNode({
          componentName: 'TabPane',
          props: { title: '标签一' },
        })
        if (pane) tabs.children?.insert(pane, 0)
      },
    },
  },
}
// #endregion advanced
