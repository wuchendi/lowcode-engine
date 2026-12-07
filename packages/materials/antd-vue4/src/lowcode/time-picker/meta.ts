import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (time-picker); see https://antdv.com/components/time-picker-cn
const meta = {
  componentName: 'ATimePicker',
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
  docUrl: 'https://antdv.com/components/time-picker-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'allowClear',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示清除按钮',
            'en-US': 'Whether allow clearing text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示清除按钮',
            'en-US': 'Whether allow clearing text',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'autofocus',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自动获取焦点',
            'en-US': 'autofocus',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自动获取焦点',
            'en-US': 'If get focus when component mounted',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'bordered',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否有边框',
            'en-US': 'Whether has border style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否有边框',
            'en-US': 'Whether has border style',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'clearIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义的清除图标',
            'en-US': 'The custom clear icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义的清除图标',
            'en-US': 'The custom clear icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd',
              component: 'AIcon',
              nameProp: 'type',
            },
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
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
        setter: 'FunctionSetter',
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
        name: 'v-model:open',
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
        name: 'popupClassName',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '弹出层类名',
            'en-US': 'The className of panel',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '弹出层类名',
            'en-US': 'The className of panel',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'popupStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '弹出层样式对象',
            'en-US': 'The style of panel',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '弹出层样式对象',
            'en-US': 'The style of panel',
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
        name: 'status',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '校验状态',
            'en-US': 'status',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置校验状态',
            'en-US': 'status',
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
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'suffixIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义的选择框后缀图标',
            'en-US': 'The custom suffix icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义的选择框后缀图标',
            'en-US': 'The custom suffix icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd',
              component: 'AIcon',
              nameProp: 'type',
            },
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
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
        name: 'v-model:value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前时间',
            'en-US': 'To set time',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前时间',
            'en-US': 'To set time',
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
      {
        name: 'valueFormat',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '绑定值的格式',
            'en-US': 'Format of binding value',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '可选，绑定值的格式，对 value、defaultValue 起作用。不指定则绑定值为 dayjs 对象',
            'en-US':
              'optional, format of binding value. If not specified, the binding value will be a Date object',
          },
        },
        setter: 'StringSetter',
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
            'zh-CN': '时间发生变化的回调',
            'en-US':
              'a callback function, can be executed when the selected time is changing',
          },
          template:
            "onChange(extParams) {\n  // a callback function, can be executed when the selected time is changing\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onOpenChange',
          description: {
            type: 'i18n',
            'zh-CN': '面板打开/关闭时的回调',
            'en-US':
              'a callback function which will be called while panel opening/closing',
          },
          template:
            "onOpenChange(extParams) {\n  // a callback function which will be called while panel opening/closing\n  console.log('onOpenChange', extParams)\n}",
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
        componentName: 'ATimePicker',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
