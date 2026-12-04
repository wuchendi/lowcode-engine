import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (date-picker); see https://ant.design/components/date-picker-cn
const meta = {
  componentName: 'DatePicker',
  title: '日期选择框',
  group: 'Ant Design 组件',
  category: '数据录入',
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
          tip: '是否显示清除按钮',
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
            'en-US': 'components',
          },
          tip: '自定义面板、输入框和底部按钮',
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
          tip: '是否默认展开控制弹层',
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
          tip: '禁用',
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
          tip: '设置日期格式，为数组时支持多格式匹配，展示以第一个为准。配置参考 dayjs#format。示例：自定义格式',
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
          tip: '多选、范围时是否自动排序',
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
          tip: '失去焦点是否要清空输入框内无效内容',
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
          tip: '定义浮层的容器，默认为 body 上新建 div',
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
          tip: '设置输入框为只读（避免在移动设备上打开虚拟键盘）',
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
            'en-US': 'locale',
          },
          tip: '国际化配置',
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
          tip: '日期面板的状态（设置后无法选择年份/月份？）',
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
          tip: '是否需要确认按钮，为 false 时失去焦点即代表选择。当设置 multiple 时默认为 false',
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
            'en-US': 'nextIcon',
          },
          tip: '自定义下一个图标',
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
        name: 'open',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '控制弹层是否展开',
            'en-US': 'open',
          },
          tip: '控制弹层是否展开',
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
            'en-US': 'panelRender',
          },
          tip: '自定义渲染面板',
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
            'en-US': 'picker',
          },
          tip: '设置选择器类型',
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
          tip: '输入框提示文字',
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
          tip: '选择框弹出的位置',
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
            'en-US': 'prefix',
          },
          tip: '自定义前缀',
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
            'en-US': 'prevIcon',
          },
          tip: '自定义上一个图标',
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
            'zh-CN': '当用户选择日期悬停选项时',
            'en-US': 'previewValue',
          },
          tip: '当用户选择日期悬停选项时，输入字段的值会发生临时更改',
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
          tip: '输入框大小，large 高度为 40px，small 为 24px，默认是 32px',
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
            'en-US': 'status',
          },
          tip: '设置校验状态',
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
            'en-US': 'suffix',
          },
          tip: '自定义后缀',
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
          tip: '自定义 >> 切换图标',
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
        name: 'superPrevIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义 << 切换图标',
            'en-US': 'superPrevIcon',
          },
          tip: '自定义 << 切换图标',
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
        name: 'variant',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '形态变体',
            'en-US': 'variant',
          },
          tip: '形态变体',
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
          tip: '不可选择的时间',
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
            'en-US': 'multiple',
          },
          tip: '是否为多选，不支持 showTime',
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
        name: 'showNow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '显示当前日期时间的快捷选择',
            'en-US': 'showNow',
          },
          tip: '显示当前日期时间的快捷选择',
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
      {
        name: 'showWeek',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'showWeek',
            'en-US': 'showWeek',
          },
          tip: 'DatePicker 下展示当前周',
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
          description: '点击清除按钮时的回调',
          template:
            "onClear(...args) {\n  // 点击清除按钮时的回调\n  console.log('onClear', ...args)\n}",
        },
        {
          name: 'onOpenChange',
          description: '弹出日历和关闭日历的回调',
          template:
            "onOpenChange(...args) {\n  // 弹出日历和关闭日历的回调\n  console.log('onOpenChange', ...args)\n}",
        },
        {
          name: 'onPanelChange',
          description: '日历面板切换的回调',
          template:
            "onPanelChange(...args) {\n  // 日历面板切换的回调\n  console.log('onPanelChange', ...args)\n}",
        },
        {
          name: 'onOk',
          description: '点击确定按钮的回调',
          template:
            "onOk(...args) {\n  // 点击确定按钮的回调\n  console.log('onOk', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '日期选择框',
      screenshot: './screenshots/date-picker.webp',
      schema: {
        componentName: 'DatePicker',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
