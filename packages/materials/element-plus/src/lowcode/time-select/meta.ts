import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (time-select); see https://element-plus.org/zh-CN/component/time-select.html
const meta = {
  componentName: 'ElTimeSelect',
  title: {
    type: 'i18n',
    'zh-CN': '时间选择',
    'en-US': 'TimeSelect',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于选择或输入日期',
    'en-US': 'Use Time Select for time input.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '表单组件',
    'en-US': 'Form',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/time-select.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选中项绑定值',
            'en-US': 'Binding value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选中项绑定值',
            'en-US': 'binding value',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁用状态',
            'en-US': 'Whether TimeSelect is disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁用状态',
            'en-US': 'whether TimeSelect is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'editable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文本框可输入',
            'en-US': 'editable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文本框可输入',
            'en-US': 'whether the input is editable',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'clearable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示清除按钮',
            'en-US': 'clearable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示清除按钮',
            'en-US': 'whether to show clear button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'includeEndTime',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在选项中包含end',
            'en-US': 'includeEndTime',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在选项中包含end',
            'en-US': 'whether end is included in options',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框尺寸',
            'en-US': 'Size of Input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框尺寸',
            'en-US': 'size of Input',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'large',
                value: 'large',
              },
              {
                title: 'default',
                value: 'default',
              },
              {
                title: 'small',
                value: 'small',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'default',
      },
      {
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '非范围选择时的占位内容',
            'en-US': 'Placeholder in non-range mode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '非范围选择时的占位内容',
            'en-US': 'placeholder in non-range mode',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '原生属性',
            'en-US': 'name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生属性',
            'en-US': 'same as name in native input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'effect',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Tooltip 主题',
            'en-US': 'Tooltip theme',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Tooltip 主题，内置了 dark / light 两种主题',
            'en-US': 'Tooltip theme, built-in theme: dark / light',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'dark',
                value: 'dark',
              },
              {
                title: 'light',
                value: 'light',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'light',
      },
      {
        name: 'prefixIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义前缀图标',
            'en-US': 'Custom prefix icon component',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义前缀图标',
            'en-US': 'custom prefix icon component',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'clearIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义清除图标',
            'en-US': 'Custom clear icon component',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义清除图标',
            'en-US': 'custom clear icon component',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'start',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '开始时间',
            'en-US': 'Start time',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '开始时间',
            'en-US': 'start time',
          },
        },
        setter: [
          {
            componentName: 'TimePicker',
            props: {
              format: 'HH:mm',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'end',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '结束时间',
            'en-US': 'End time',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '结束时间',
            'en-US': 'end time',
          },
        },
        setter: [
          {
            componentName: 'TimePicker',
            props: {
              format: 'HH:mm',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'step',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '间隔时间',
            'en-US': 'Time step',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '间隔时间',
            'en-US': 'time step',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'minTime',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '最早时间点',
            'en-US': 'Minimum time',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '最早时间点，早于该时间的时间段将被禁用',
            'en-US': 'minimum time, any time before this time will be disabled',
          },
        },
        setter: [
          {
            componentName: 'TimePicker',
            props: {
              format: 'HH:mm',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'maxTime',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '最晚时间点',
            'en-US': 'Maximum time',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '最晚时间点，晚于该时间的时间段将被禁用',
            'en-US': 'maximum time, any time after this time will be disabled',
          },
        },
        setter: [
          {
            componentName: 'TimePicker',
            props: {
              format: 'HH:mm',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'format',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '时间格式',
            'en-US': 'Format of time',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置时间格式',
            'en-US': 'set format of time',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'emptyValues',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '组件的空值配置',
            'en-US': 'Empty values of component',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '组件的空值配置， 参考config-provider',
            'en-US': 'empty values of component, see config-provider',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'valueOnClear',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '清空选项的值',
            'en-US': 'Clear return value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '清空选项的值， 参考config-provider',
            'en-US': 'clear return value, see config-provider',
          },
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
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'popperClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popperClass',
            'en-US': 'popperClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '为 TimeSelect 下拉面板设置自定义类名',
            'en-US': "custom class name for TimeSelect's dropdown",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'popperStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popperStyle',
            'en-US': 'popperStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '为 TimeSelect 下拉面板设置自定义样式',
            'en-US': "custom style for TimeSelect's dropdown",
          },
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
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '用户确认选定的值时触发',
            'en-US': 'triggers when user confirms the value',
          },
          template:
            "onChange(...args, extParams) {\n  // triggers when user confirms the value\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onBlur',
          description: {
            type: 'i18n',
            'zh-CN': '在组件 Input 失去焦点时触发',
            'en-US': 'triggers when Input blurs',
          },
          template:
            "onBlur(...args, extParams) {\n  // triggers when Input blurs\n  console.log('onBlur', ...args)\n}",
        },
        {
          name: 'onFocus',
          description: {
            type: 'i18n',
            'zh-CN': '在组件 Input 获得焦点时触发',
            'en-US': 'triggers when Input focuses',
          },
          template:
            "onFocus(...args, extParams) {\n  // triggers when Input focuses\n  console.log('onFocus', ...args)\n}",
        },
        {
          name: 'onClear',
          description: {
            type: 'i18n',
            'zh-CN': '可清空的单选模式下用户点击清空按钮时触发',
            'en-US':
              'triggers when the clear icon is clicked in a clearable TimeSelect',
          },
          template:
            "onClear(...args, extParams) {\n  // triggers when the clear icon is clicked in a clearable TimeSelect\n  console.log('onClear', ...args)\n}",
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
        'zh-CN': '时间选择',
        'en-US': 'TimeSelect',
      },
      screenshot: './screenshots/time-select.webp',
      schema: {
        componentName: 'ElTimeSelect',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
