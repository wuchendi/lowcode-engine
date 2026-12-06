import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (time-picker); see https://1x.antdv.com/components/time-picker-cn/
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
  docUrl: 'https://1x.antdv.com/components/time-picker-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'addon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选择框底部显示自定义的内容',
            'en-US': 'addon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选择框底部显示自定义的内容',
            'en-US': 'some addon to timepicker panel bottom',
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
        name: 'allowClear',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示清除按钮',
            'en-US': 'Allow clearing text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示清除按钮',
            'en-US': 'allow clearing text',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'autoFocus',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自动获取焦点',
            'en-US': 'autoFocus',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自动获取焦点',
            'en-US': 'get focus when component mounted',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'clearText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '清除按钮的提示文案',
            'en-US': 'Clear tooltip of icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '清除按钮的提示文案',
            'en-US': 'clear tooltip of icon',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'clear',
      },
      {
        name: 'defaultOpenValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'defaultOpenValue',
            'en-US': 'Default open panel value',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '当 defaultValue/value 不存在时，可以设置面板打开时默认选中的值',
            'en-US':
              'default open panel value, used to set utcOffset,locale if value/defaultValue absent',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'defaultValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认时间',
            'en-US': 'To set default time',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认时间',
            'en-US': 'to set default time',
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
            'zh-CN': '禁用全部操作',
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁用全部操作',
            'en-US': 'determine whether the TimePicker is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'disabledHours',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁止选择部分小时选项',
            'en-US': 'disabledHours',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁止选择部分小时选项',
            'en-US': 'to specify the hours that cannot be selected',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'disabledMinutes',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁止选择部分分钟选项',
            'en-US': 'disabledMinutes',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁止选择部分分钟选项',
            'en-US': 'to specify the minutes that cannot be selected',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'disabledSeconds',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁止选择部分秒选项',
            'en-US': 'disabledSeconds',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁止选择部分秒选项',
            'en-US': 'to specify the seconds that cannot be selected',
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
            'en-US': 'to set the time format',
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
              'to set the container of the floating layer, while the default is to create a div element in body',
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
            'en-US': 'hide the options that can not be selected',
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
            'en-US': 'interval between hours in picker',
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
            'en-US': 'interval between minutes in picker',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 1,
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
            'en-US': 'whether to popup panel',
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
            'en-US': "display when there's no value",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'popupClassName',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '弹出层类名',
            'en-US': 'ClassName of panel',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '弹出层类名',
            'en-US': 'className of panel',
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
            'en-US': 'Style of panel',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '弹出层样式对象',
            'en-US': 'style of panel',
          },
        },
        setter: 'JsonSetter',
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
            'en-US': 'interval between seconds in picker',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 1,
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
              library: 'antd3',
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
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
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
              library: 'antd3',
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
          {
            componentName: 'StringSetter',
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
              'display as 12 hours format, with default format h:mm:ss a',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前时间',
            'en-US': 'To set time',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前时间',
            'en-US': 'to set time',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'align',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'align',
            'en-US': 'align',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '该值将合并到 placement 的配置中，设置参考 dom-align',
            'en-US':
              "this value will be merged into placement's config, please refer to the settings dom-align",
          },
        },
        setter: 'JsonSetter',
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
              '可选，绑定值的格式，对 value、defaultValue 起作用。不指定则绑定值为 moment 对象',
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
