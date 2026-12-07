import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (date-picker); see https://antdv.com/components/date-picker-cn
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
  docUrl: 'https://antdv.com/components/date-picker-cn',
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
        name: 'dateRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义日期单元格的内容',
            'en-US': 'dateRender',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义日期单元格的内容',
            'en-US': 'Custom rendering function for date cells',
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
            'en-US': 'Determine whether the DatePicker is disabled',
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
            'en-US': 'Specify the date that cannot be selected',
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
              '设置日期格式，为数组时支持多格式匹配，展示以第一个为准。配置参考 dayjs，支持自定义格式',
            'en-US':
              'To set the date format, refer to dayjs. When an array is provided, all values are used for parsing and first value is used for formatting, support Custom Format',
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
        name: 'popupClassName',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popupClassName',
            'en-US': 'popupClassName',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '额外的弹出日历 className',
            'en-US': 'To customize the className of the popup calendar',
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
            'en-US': 'Localization configuration',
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
            'en-US': 'The picker panel mode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '日期面板的状态',
            'en-US': 'The picker panel mode',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'time',
                value: 'time',
              },
              {
                title: 'date',
                value: 'date',
              },
              {
                title: 'month',
                value: 'month',
              },
              {
                title: 'year',
                value: 'year',
              },
              {
                title: 'decade',
                value: 'decade',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'nextIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义下一个图标',
            'en-US': 'The custom next icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义下一个图标',
            'en-US': 'The custom next icon',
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
        name: 'open',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '控制弹层是否展开',
            'en-US': 'open',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '控制弹层是否展开',
            'en-US': 'The open state of picker',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'picker',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选择器类型',
            'en-US': 'Picker type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置选择器类型',
            'en-US': 'Set picker type',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'date',
                value: 'date',
              },
              {
                title: 'week',
                value: 'week',
              },
              {
                title: 'month',
                value: 'month',
              },
              {
                title: 'quarter',
                value: 'quarter',
              },
              {
                title: 'year',
                value: 'year',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'date',
      },
      {
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框提示文字',
            'en-US': 'placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框提示文字',
            'en-US': 'The placeholder of date input',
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
            'en-US': 'To customize the style of the popup calendar',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'prevIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义上一个图标',
            'en-US': 'The custom prev icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义上一个图标',
            'en-US': 'The custom prev icon',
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
                title: 'middle',
                value: 'middle',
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
        name: 'superNextIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义 << 切换图标',
            'en-US': 'superNextIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 << 切换图标',
            'en-US': 'The custom super next icon',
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
        name: 'superPrevIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义 >> 切换图标',
            'en-US': 'superPrevIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 >> 切换图标',
            'en-US': 'The custom super prev icon',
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
              '可选，绑定值的格式，对 value、defaultValue、defaultPickerValue 起作用。不指定则绑定值为 dayjs 对象',
            'en-US':
              'optional, format of binding value. If not specified, the binding value will be a Date object',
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
            'en-US': 'To set default picker date',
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
            componentName: 'StringSetter',
          },
          {
            componentName: 'FunctionSetter',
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
        name: 'showNow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'showNow',
            'en-US': 'showNow',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当设定了 showTime 的时候，面板是否显示“此刻”按钮',
            'en-US':
              "Whether to show 'Now' button on panel when showTime is set",
          },
        },
        setter: 'BoolSetter',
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
            'en-US': 'Whether to show Today button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
