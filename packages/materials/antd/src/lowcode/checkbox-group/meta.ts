import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (checkbox); see https://ant.design/components/checkbox-cn
const meta = {
  componentName: 'Checkbox.Group',
  title: '多选框 Group',
  group: 'Ant Design 组件',
  category: '数据录入',
  docUrl: 'https://ant.design/components/checkbox-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'defaultValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认选中的选项',
            'en-US': 'defaultValue',
          },
          tip: '默认选中的选项',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '整组失效',
            'en-US': 'disabled',
          },
          tip: '整组失效',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'name',
            'en-US': 'name',
          },
          tip: 'CheckboxGroup 下所有 input[type="checkbox"] 的 name 属性',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'options',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定可选项',
            'en-US': 'options',
          },
          tip: '指定可选项',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定选中的选项',
            'en-US': 'value',
          },
          tip: '指定选中的选项',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onChange',
          description: '变化时的回调函数',
          template:
            "onChange(...args) {\n  // 变化时的回调函数\n  console.log('onChange', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '多选框 Group',
      screenshot: './screenshots/checkbox-group.webp',
      schema: {
        componentName: 'Checkbox.Group',
        props: {
          options: [
            {
              label: '选项一',
              value: 'a',
            },
            {
              label: '选项二',
              value: 'b',
            },
          ],
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
