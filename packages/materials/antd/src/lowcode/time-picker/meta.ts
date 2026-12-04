import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (time-picker); see https://ant.design/components/time-picker-cn
const meta = {
  componentName: 'TimePicker',
  title: '时间选择框',
  group: 'Ant Design 组件',
  category: '数据录入',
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
          tip: '是否显示清除按钮',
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
          tip: '在滚动时改变选择值',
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
            'en-US': 'components',
          },
          tip: '自定义面板、输入框和底部按钮，详见 DatePicker Components',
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
          tip: '禁用全部操作',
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
          tip: '不可选择的时间',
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
          tip: '展示的时间格式',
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
          tip: '定义浮层的容器，默认为 body 上新建 div',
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
          tip: '隐藏禁止选择的选项',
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
          tip: '小时选项间隔',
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
          tip: '设置输入框为只读（避免在移动设备上打开虚拟键盘）',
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
          tip: '分钟选项间隔',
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
          tip: '是否需要确认按钮，为 false 时失去焦点即代表选择',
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
            'en-US': 'open',
          },
          tip: '面板是否打开',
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
          tip: '没有值的时候显示的内容',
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
        name: 'previewValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当用户选择时间悬停选项时',
            'en-US': 'previewValue',
          },
          tip: '当用户选择时间悬停选项时，输入字段的值会发生临时更改',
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
          tip: '选择框底部显示自定义的内容',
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
          tip: '秒选项间隔',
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
          tip: '面板是否显示“此刻”按钮',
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
        name: 'use12Hours',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '使用 12 小时制',
            'en-US': 'use12Hours',
          },
          tip: '使用 12 小时制，为 true 时 format 默认为 h:mm:ss a',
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
          description: '面板打开/关闭时的回调',
          template:
            "onOpenChange(...args) {\n  // 面板打开/关闭时的回调\n  console.log('onOpenChange', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '时间选择框',
      screenshot: './screenshots/time-picker.webp',
      schema: {
        componentName: 'TimePicker',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
