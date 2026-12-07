import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (date-picker); see https://ant.design/components/date-picker-cn
const meta = {
  componentName: 'DatePicker.RangePicker',
  title: {
    type: 'i18n',
    'zh-CN': '日期选择框 RangePicker',
    'en-US': 'DatePicker RangePicker',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据录入',
    'en-US': 'Data Entry',
  },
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
          tip: {
            type: 'i18n',
            'zh-CN': '允许起始项部分为空',
            'en-US': 'Allow start or end input leave empty',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '禁用起始项',
            'en-US': 'If disable start or end',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '展示的日期格式，配置参考 dayjs#format。',
            'en-US': 'To set the date format. refer to dayjs#format',
          },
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
            'en-US': 'Config input ids',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置输入框 id 属性。',
            'en-US': 'Config input ids',
          },
        },
        setter: 'JsonSetter',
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
          tip: {
            type: 'i18n',
            'zh-CN': '在面板中添加额外的页脚',
            'en-US': 'Render extra footer in panel',
          },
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
            'en-US': 'Separator between inputs',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置分隔符',
            'en-US': 'Set separator between inputs',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '增加时间选择功能',
            'en-US': 'To provide an additional time selection',
          },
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
          description: {
            type: 'i18n',
            'zh-CN': '聚焦时回调',
            'en-US': 'Trigger when get focus',
          },
          template:
            "onFocus(...args) {\n  // Trigger when get focus\n  console.log('onFocus', ...args)\n}",
        },
        {
          name: 'onBlur',
          description: {
            type: 'i18n',
            'zh-CN': '失焦时回调',
            'en-US': 'Trigger when lose focus',
          },
          template:
            "onBlur(...args) {\n  // Trigger when lose focus\n  console.log('onBlur', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '日期选择框 RangePicker',
        'en-US': 'DatePicker RangePicker',
      },
      screenshot: './screenshots/date-picker-range-picker.webp',
      schema: {
        componentName: 'DatePicker.RangePicker',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
