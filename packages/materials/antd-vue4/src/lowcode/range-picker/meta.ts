import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (date-picker); see https://antdv.com/components/date-picker-cn
const meta = {
  componentName: 'ARangePicker',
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
  docUrl: 'https://antdv.com/components/date-picker-cn',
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
        name: 'dateRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义日期单元格的内容',
            'en-US': 'Customize date cell',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义日期单元格的内容。',
            'en-US': 'Customize date cell.',
          },
        },
        setter: [
          {
            componentName: 'RadioGroupSetter',
            props: {
              options: [
                {
                  title: ' | ',
                  value: ' | ',
                },
                {
                  title: ' }}',
                  value: ' }}',
                },
              ],
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'defaultPickerValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认面板日期',
            'en-US': 'defaultPickerValue',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认面板日期',
            'en-US': 'To set default picker date',
          },
        },
        setter: 'JsonSetter',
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
        name: 'disabledTime',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '不可选择的时间',
            'en-US': 'disabledTime',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '不可选择的时间',
            'en-US': 'To specify the time that cannot be selected',
          },
        },
        setter: [
          {
            componentName: 'RadioGroupSetter',
            props: {
              options: [
                {
                  title: 'start',
                  value: 'start',
                },
                {
                  title: 'end',
                  value: 'end',
                },
              ],
            },
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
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
            'zh-CN': '展示的日期格式',
            'en-US': 'To set the date format, refer to dayjs',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'presets',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '预设时间范围快捷选择',
            'en-US': 'presets',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '预设时间范围快捷选择',
            'en-US': 'The preset ranges for quick selection',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'ranges',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '预设时间范围快捷选择',
            'en-US': 'ranges',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '预设时间范围快捷选择',
            'en-US': 'The preseted ranges for quick selection',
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
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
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
        setter: 'StringSetter',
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
      {
        name: 'v-model:value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '日期',
            'en-US': 'To set date',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '日期',
            'en-US': 'To set date',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onCalendarChange',
          description: {
            type: 'i18n',
            'zh-CN': '待选日期发生变化的回调',
            'en-US':
              'Callback function, can be executed when the start time or the end time of the range is changing.',
          },
          template:
            "onCalendarChange(extParams) {\n  // Callback function, can be executed when the start time or the end time of the range is changing.\n  console.log('onCalendarChange', extParams)\n}",
        },
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '日期范围发生变化的回调',
            'en-US':
              'a callback function, can be executed when the selected time is changing',
          },
          template:
            "onChange(extParams) {\n  // a callback function, can be executed when the selected time is changing\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onOk',
          description: {
            type: 'i18n',
            'zh-CN': '点击确定按钮的回调',
            'en-US': 'callback when click ok button',
          },
          template:
            "onOk(extParams) {\n  // callback when click ok button\n  console.log('onOk', extParams)\n}",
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
      screenshot: './screenshots/range-picker.webp',
      schema: {
        componentName: 'ARangePicker',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
