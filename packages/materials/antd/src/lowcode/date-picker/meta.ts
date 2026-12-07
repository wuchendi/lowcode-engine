import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (date-picker); see https://ant.design/components/date-picker-cn
const meta = {
  componentName: 'DatePicker',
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
  docUrl: 'https://ant.design/components/date-picker-cn',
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
        name: 'components',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义面板、输入框和底部按钮',
            'en-US': 'Custom panels',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义面板、输入框和底部按钮',
            'en-US': 'Custom panels, input, and footer buttons',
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
        name: 'defaultOpen',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否默认展开控制弹层',
            'en-US': 'defaultOpen',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否默认展开控制弹层',
            'en-US': 'Initial open state of picker',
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
              '设置日期格式，为数组时支持多格式匹配，展示以第一个为准。配置参考 dayjs#format。示例：自定义格式',
            'en-US':
              'To set the date format, support multi-format matching when it is an array, display the first one shall prevail. refer to dayjs#format. for example: Custom Format',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'order',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '多选、范围时是否自动排序',
            'en-US': 'order',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '多选、范围时是否自动排序',
            'en-US': 'Auto order date when multiple or range selection',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'preserveInvalidOnBlur',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'preserveInvalidOnBlur',
            'en-US': 'preserveInvalidOnBlur',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '失去焦点是否要清空输入框内无效内容',
            'en-US':
              "Don't clear the input on blur even when the typed value is invalid",
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
            'en-US': 'mode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '日期面板的状态（设置后无法选择年份/月份？）',
            'en-US':
              'The picker panel mode（ Cannot select year or month anymore? )',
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
        name: 'needConfirm',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否需要确认按钮',
            'en-US': 'needConfirm',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否需要确认按钮，为 false 时失去焦点即代表选择。当设置 multiple 时默认为 false',
            'en-US':
              'Need click confirm button to trigger value change. Default false when multiple',
          },
        },
        setter: 'BoolSetter',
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
              component: 'Icon',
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
        name: 'panelRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义渲染面板',
            'en-US': 'Customize panel render',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义渲染面板',
            'en-US': 'Customize panel render',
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
              component: 'Icon',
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
        name: 'previewValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当用户选择日期悬停选项时',
            'en-US': 'previewValue',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当用户选择日期悬停选项时，输入字段的值会发生临时更改',
            'en-US':
              'When the user selects the date hover option, the value of the input field undergoes a temporary change',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'hover',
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
        name: 'superNextIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义 >> 切换图标',
            'en-US': 'superNextIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 >> 切换图标',
            'en-US': 'The custom super next icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd',
              component: 'Icon',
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
        name: 'superPrevIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义 << 切换图标',
            'en-US': 'superPrevIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 << 切换图标',
            'en-US': 'The custom super prev icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd',
              component: 'Icon',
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
        name: 'multiple',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为多选',
            'en-US': 'Enable multiple selection',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为多选，不支持 showTime',
            'en-US': 'Enable multiple selection. Not support showTime',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
        name: 'showNow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '显示当前日期时间的快捷选择',
            'en-US': 'showNow',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '显示当前日期时间的快捷选择',
            'en-US': 'Show the fast access of current datetime',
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
        name: 'showWeek',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'showWeek',
            'en-US': 'showWeek',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'DatePicker 下展示当前周',
            'en-US': 'Show week info when in DatePicker',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
            'zh-CN': '弹出日历和关闭日历的回调',
            'en-US':
              'Callback function, can be executed whether the popup calendar is popped up or closed',
          },
          template:
            "onOpenChange(...args) {\n  // Callback function, can be executed whether the popup calendar is popped up or closed\n  console.log('onOpenChange', ...args)\n}",
        },
        {
          name: 'onPanelChange',
          description: {
            type: 'i18n',
            'zh-CN': '日历面板切换的回调',
            'en-US': 'Callback when picker panel mode is changed',
          },
          template:
            "onPanelChange(...args) {\n  // Callback when picker panel mode is changed\n  console.log('onPanelChange', ...args)\n}",
        },
        {
          name: 'onOk',
          description: {
            type: 'i18n',
            'zh-CN': '点击确定按钮的回调',
            'en-US': 'Callback when click ok button',
          },
          template:
            "onOk(...args) {\n  // Callback when click ok button\n  console.log('onOk', ...args)\n}",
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
        componentName: 'DatePicker',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
