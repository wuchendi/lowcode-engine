import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (date-picker); see https://1x.antdv.com/components/date-picker-cn/
const meta = {
  componentName: 'ADatePicker',
  title: {
    type: 'i18n',
    'zh-CN': '日期选择框',
    'en-US': 'DatePicker',
  },
  description: {
    type: 'i18n',
    'zh-CN': '输入或选择日期的控件。',
    'en-US': 'To select or input a date.',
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
  docUrl: 'https://1x.antdv.com/components/date-picker-cn/',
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
            'en-US': 'Whether to show clear button',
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
        name: 'dateRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '作用域插槽',
            'en-US': 'dateRender',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '作用域插槽，自定义日期单元格的内容',
            'en-US':
              'custom rendering function for date cells by setting a scoped slot',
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
            'zh-CN': '禁用',
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁用',
            'en-US': 'determine whether the DatePicker is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'disabledDate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '不可选择的日期',
            'en-US': 'disabledDate',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '不可选择的日期',
            'en-US': 'specify the date that cannot be selected',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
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
        name: 'getCalendarContainer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '定义浮层的容器',
            'en-US': 'getCalendarContainer',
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
        name: 'locale',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '国际化配置',
            'en-US': 'Localization configuration',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '国际化配置',
            'en-US': 'localization configuration',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'mode',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '日期面板的状态',
            'en-US': 'mode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '日期面板的状态（设置后无法选择年份/月份？）',
            'en-US': 'picker panel mode（Cannot select year or month anymore?',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'open',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '控制弹层是否展开',
            'en-US': 'Open state of picker',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '控制弹层是否展开',
            'en-US': 'open state of picker',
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
            'zh-CN': '输入框提示文字',
            'en-US': 'Placeholder of date input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框提示文字',
            'en-US': 'placeholder of date input',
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
        name: 'popupStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '额外的弹出日历样式',
            'en-US': 'popupStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '额外的弹出日历样式',
            'en-US': 'to customize the style of the popup calendar',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'dropdownClassName',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'dropdownClassName',
            'en-US': 'dropdownClassName',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '额外的弹出日历 className',
            'en-US': 'to customize the className of the popup calendar',
          },
        },
        setter: 'StringSetter',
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
              'determine the size of the input box, the height of large and small, are 40px and 24px respectively, while default size is 32px',
          },
        },
        setter: 'StringSetter',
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
        ],
        supportVariable: true,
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
              '可选，绑定值的格式，对 value、defaultValue、defaultPickerValue 起作用。不指定则绑定值为 moment 对象',
            'en-US':
              'optional, format of binding value. If not specified, the binding value will be a Date object',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'defaultValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认日期',
            'en-US': 'To set default date',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认日期',
            'en-US': 'to set default date',
          },
        },
        setter: 'StringSetter',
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
            'en-US': 'to set default picker date',
          },
        },
        setter: 'StringSetter',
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
            'en-US': 'to specify the time that cannot be selected',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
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
            'zh-CN': '日期格式',
            'en-US': 'format',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '设置日期格式，为数组时支持多格式匹配，展示以第一个为准。配置参考 moment.js',
            'en-US': 'to set the date format, refer to moment.js',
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
            'en-US': 'render extra footer in panel by setting a scoped slot',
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
            'en-US': 'to provide an additional time selection',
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
        name: 'showToday',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示“今天”按钮',
            'en-US': 'showToday',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示“今天”按钮',
            'en-US': 'whether to show "Today" button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '日期',
            'en-US': 'To set date',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '日期',
            'en-US': 'to set date',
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
          name: 'onOpenChange',
          description: {
            type: 'i18n',
            'zh-CN': '弹出日历和关闭日历的回调',
            'en-US':
              'a callback function, can be executed whether the popup calendar is popped up or closed',
          },
          template:
            "onOpenChange(extParams) {\n  // a callback function, can be executed whether the popup calendar is popped up or closed\n  console.log('onOpenChange', extParams)\n}",
        },
        {
          name: 'onPanelChange',
          description: {
            type: 'i18n',
            'zh-CN': '日期面板变化时的回调',
            'en-US': 'callback when picker panel mode is changed',
          },
          template:
            "onPanelChange(extParams) {\n  // callback when picker panel mode is changed\n  console.log('onPanelChange', extParams)\n}",
        },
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
        'zh-CN': '日期选择框',
        'en-US': 'DatePicker',
      },
      screenshot: './screenshots/date-picker.webp',
      schema: {
        componentName: 'ADatePicker',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
