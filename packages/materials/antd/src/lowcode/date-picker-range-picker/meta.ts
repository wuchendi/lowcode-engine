import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (date-picker); see https://ant.design/components/date-picker-cn
const meta = {
  componentName: 'DatePicker.RangePicker',
  title: '日期选择框 RangePicker',
  group: 'Ant Design 组件',
  category: '数据录入',
  docUrl: 'https://ant.design/components/date-picker-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'allowEmpty',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '允许起始项部分为空',
            'en-US': 'allowEmpty',
          },
          tip: '允许起始项部分为空',
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁用起始项',
            'en-US': 'disabled',
          },
          tip: '禁用起始项',
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'format',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '展示的日期格式',
            'en-US': 'format',
          },
          tip: '展示的日期格式，配置参考 dayjs#format。',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'id',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框 id 属性',
            'en-US': 'id',
          },
          tip: '设置输入框 id 属性。',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'renderExtraFooter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '在面板中添加额外的页脚',
            'en-US': 'renderExtraFooter',
          },
          tip: '在面板中添加额外的页脚',
        },
        setter: [
          {
            componentName: 'FunctionSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
        supportVariable: true,
      },
      {
        name: 'separator',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '分隔符',
            'en-US': 'separator',
          },
          tip: '设置分隔符',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
        supportVariable: true,
      },
      {
        name: 'showTime',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '增加时间选择功能',
            'en-US': 'showTime',
          },
          tip: '增加时间选择功能',
        },
        setter: [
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
          name: 'onFocus',
          description: '聚焦时回调',
          template:
            "onFocus(...args) {\n  // 聚焦时回调\n  console.log('onFocus', ...args)\n}",
        },
        {
          name: 'onBlur',
          description: '失焦时回调',
          template:
            "onBlur(...args) {\n  // 失焦时回调\n  console.log('onBlur', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '日期选择框 RangePicker',
      screenshot: './screenshots/date-picker-range-picker.webp',
      schema: {
        componentName: 'DatePicker.RangePicker',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
