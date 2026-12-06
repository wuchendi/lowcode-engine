import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (time-picker); see https://ant.design/components/time-picker-cn
const meta = {
  componentName: 'TimePicker',
  title: {
    type: 'i18n',
    'zh-CN': '时间选择框',
    'en-US': 'TimePicker',
  },
  description: {
    type: 'i18n',
    'zh-CN': '输入或选择时间的控件。',
    'en-US': 'To select/input a time.',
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
  docUrl: 'https://ant.design/components/time-picker-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'allowClear',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示清除按钮',
            'en-US': 'allowClear',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示清除按钮',
            'en-US': 'Whether to show a clear button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'changeOnScroll',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '在滚动时改变选择值',
            'en-US': 'changeOnScroll',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '在滚动时改变选择值',
            'en-US': 'Trigger selection when scroll the column',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'components',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义面板、输入框和底部按钮',
            'en-US': 'Custom panels',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义面板、输入框和底部按钮，详见 DatePicker Components',
            'en-US':
              'Custom panels, input, and footer buttons. See DatePicker Components',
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
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁用全部操作',
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁用全部操作',
            'en-US': 'Determine whether the TimePicker is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'format',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '展示的时间格式',
            'en-US': 'format',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '展示的时间格式',
            'en-US': 'To set the time format',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'getPopupContainer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '定义浮层的容器',
            'en-US': 'getPopupContainer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '定义浮层的容器，默认为 body 上新建 div',
            'en-US':
              'To set the container of the floating layer, while the default is to create a div element in body',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'hideDisabledOptions',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '隐藏禁止选择的选项',
            'en-US': 'hideDisabledOptions',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '隐藏禁止选择的选项',
            'en-US': 'Whether hide the options that can not be selected',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'hourStep',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '小时选项间隔',
            'en-US': 'hourStep',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '小时选项间隔',
            'en-US': 'Interval between hours in picker',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 1,
      },
      {
        name: 'inputReadOnly',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框为只读',
            'en-US': 'inputReadOnly',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置输入框为只读（避免在移动设备上打开虚拟键盘）',
            'en-US':
              'Set the readonly attribute of the input tag (avoids virtual keyboard on touch devices)',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'minuteStep',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '分钟选项间隔',
            'en-US': 'minuteStep',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '分钟选项间隔',
            'en-US': 'Interval between minutes in picker',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 1,
      },
      {
        name: 'needConfirm',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否需要确认按钮',
            'en-US': 'needConfirm',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否需要确认按钮，为 false 时失去焦点即代表选择',
            'en-US': 'Need click confirm button to trigger value change',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'open',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '面板是否打开',
            'en-US': 'Whether to popup panel',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '面板是否打开',
            'en-US': 'Whether to popup panel',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '没有值的时候显示的内容',
            'en-US': 'placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '没有值的时候显示的内容',
            'en-US': "Display when there's no value",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'placement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选择框弹出的位置',
            'en-US': 'placement',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选择框弹出的位置',
            'en-US': 'The position where the selection box pops up',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'bottomLeft',
                value: 'bottomLeft',
              },
              {
                title: 'bottomRight',
                value: 'bottomRight',
              },
              {
                title: 'topLeft',
                value: 'topLeft',
              },
              {
                title: 'topRight',
                value: 'topRight',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'bottomLeft',
      },
      {
        name: 'prefix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义前缀',
            'en-US': 'The custom prefix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义前缀',
            'en-US': 'The custom prefix',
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
        name: 'previewValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当用户选择时间悬停选项时',
            'en-US': 'previewValue',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当用户选择时间悬停选项时，输入字段的值会发生临时更改',
            'en-US':
              'When the user selects the time hover option, the value of the input field undergoes a temporary change',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'hover',
      },
      {
        name: 'renderExtraFooter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选择框底部显示自定义的内容',
            'en-US': 'renderExtraFooter',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选择框底部显示自定义的内容',
            'en-US':
              'Called from time picker panel to render some addon to its bottom',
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
        name: 'secondStep',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '秒选项间隔',
            'en-US': 'secondStep',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '秒选项间隔',
            'en-US': 'Interval between seconds in picker',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 1,
      },
      {
        name: 'showNow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '面板是否显示“此刻”按钮',
            'en-US': 'showNow',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '面板是否显示“此刻”按钮',
            'en-US': 'Whether to show Now button on panel',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框大小',
            'en-US': 'size',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '输入框大小，large 高度为 40px，small 为 24px，默认是 32px',
            'en-US':
              'To determine the size of the input box, the height of large and small, are 40px and 24px respectively, while default size is 32px',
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
                title: 'medium',
                value: 'medium',
              },
              {
                title: 'small',
                value: 'small',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'status',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '校验状态',
            'en-US': 'Validation status',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置校验状态',
            'en-US': 'Set validation status',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'error',
                value: 'error',
              },
              {
                title: 'warning',
                value: 'warning',
              },
              {
                title: 'success',
                value: 'success',
              },
              {
                title: 'validating',
                value: 'validating',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'suffix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义后缀',
            'en-US': 'The custom suffix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义后缀',
            'en-US': 'The custom suffix',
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
        name: 'use12Hours',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '使用 12 小时制',
            'en-US': 'use12Hours',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '使用 12 小时制，为 true 时 format 默认为 h:mm:ss a',
            'en-US':
              'Display as 12 hours format, with default format h:mm:ss a',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'variant',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '形态变体',
            'en-US': 'Variants of picker',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '形态变体',
            'en-US': 'Variants of picker',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'outlined',
                value: 'outlined',
              },
              {
                title: 'borderless',
                value: 'borderless',
              },
              {
                title: 'filled',
                value: 'filled',
              },
              {
                title: 'underlined',
                value: 'underlined',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'outlined',
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onClear',
          description: {
            type: 'i18n',
            'zh-CN': '点击清除按钮时的回调',
            'en-US': 'Callback when click the clear button',
          },
          template:
            "onClear(...args) {\n  // Callback when click the clear button\n  console.log('onClear', ...args)\n}",
        },
        {
          name: 'onOpenChange',
          description: {
            type: 'i18n',
            'zh-CN': '面板打开/关闭时的回调',
            'en-US':
              'A callback function which will be called while panel opening/closing',
          },
          template:
            "onOpenChange(...args) {\n  // A callback function which will be called while panel opening/closing\n  console.log('onOpenChange', ...args)\n}",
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
        'zh-CN': '时间选择框',
        'en-US': 'TimePicker',
      },
      screenshot: './screenshots/time-picker.webp',
      schema: {
        componentName: 'TimePicker',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
