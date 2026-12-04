import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (color-picker); see https://ant.design/components/color-picker-cn
const meta = {
  componentName: 'ColorPicker',
  title: '颜色选择器',
  group: 'Ant Design 组件',
  category: '数据录入',
  docUrl: 'https://ant.design/components/color-picker-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'allowClear',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '允许清除选择的颜色',
            'en-US': 'allowClear',
          },
          tip: '允许清除选择的颜色',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'arrow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '配置弹出的箭头',
            'en-US': 'arrow',
          },
          tip: '配置弹出的箭头',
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
        defaultValue: true,
      },
      {
        name: 'defaultValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '颜色默认的值',
            'en-US': 'defaultValue',
          },
          tip: '颜色默认的值',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'defaultFormat',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '颜色格式默认的值',
            'en-US': 'defaultFormat',
          },
          tip: '颜色格式默认的值',
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'rgb',
                value: 'rgb',
              },
              {
                title: 'hex',
                value: 'hex',
              },
              {
                title: 'hsb',
                value: 'hsb',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'hex',
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁用颜色选择器',
            'en-US': 'disabled',
          },
          tip: '禁用颜色选择器',
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'disabledAlpha',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁用透明度',
            'en-US': 'disabledAlpha',
          },
          tip: '禁用透明度',
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'disabledFormat',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁用选择颜色格式',
            'en-US': 'disabledFormat',
          },
          tip: '禁用选择颜色格式',
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'destroyOnHidden',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '关闭后是否销毁弹窗',
            'en-US': 'destroyOnHidden',
          },
          tip: '关闭后是否销毁弹窗',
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
            'zh-CN': '颜色格式',
            'en-US': 'format',
          },
          tip: '颜色格式',
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'rgb',
                value: 'rgb',
              },
              {
                title: 'hex',
                value: 'hex',
              },
              {
                title: 'hsb',
                value: 'hsb',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'mode',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选择器模式',
            'en-US': 'mode',
          },
          tip: '选择器模式，用于配置单色与渐变',
        },
        setter: 'JsonSetter',
        supportVariable: true,
        defaultValue: 'single',
      },
      {
        name: 'open',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示弹出窗口',
            'en-US': 'open',
          },
          tip: '是否显示弹出窗口',
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'presets',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '预设的颜色',
            'en-US': 'presets',
          },
          tip: '预设的颜色',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'placement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '弹出窗口的位置',
            'en-US': 'placement',
          },
          tip: '弹出窗口的位置',
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'bottomLeft',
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
            componentName: 'JsonSetter',
          },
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
        name: 'showText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '显示颜色文本',
            'en-US': 'showText',
          },
          tip: '显示颜色文本',
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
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
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '触发器大小',
            'en-US': 'size',
          },
          tip: '设置触发器大小',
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
        defaultValue: 'medium',
      },
      {
        name: 'trigger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '颜色选择器的触发模式',
            'en-US': 'trigger',
          },
          tip: '颜色选择器的触发模式',
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'hover',
                value: 'hover',
              },
              {
                title: 'click',
                value: 'click',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'click',
      },
      {
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '颜色的值',
            'en-US': 'value',
          },
          tip: '颜色的值',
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
          description: '颜色变化的回调',
          template:
            "onChange(...args) {\n  // 颜色变化的回调\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onChangeComplete',
          description:
            '颜色选择完成的回调，通过 onChangeComplete 对 value 受控时拖拽不会改变展示颜色',
          template:
            "onChangeComplete(...args) {\n  // 颜色选择完成的回调，通过 onChangeComplete 对 value 受控时拖拽不会改变展示颜色\n  console.log('onChangeComplete', ...args)\n}",
        },
        {
          name: 'onFormatChange',
          description: '颜色格式变化的回调',
          template:
            "onFormatChange(...args) {\n  // 颜色格式变化的回调\n  console.log('onFormatChange', ...args)\n}",
        },
        {
          name: 'onOpenChange',
          description: '当 open 被改变时的回调',
          template:
            "onOpenChange(...args) {\n  // 当 open 被改变时的回调\n  console.log('onOpenChange', ...args)\n}",
        },
        {
          name: 'onClear',
          description: '清除的回调',
          template:
            "onClear(...args) {\n  // 清除的回调\n  console.log('onClear', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '颜色选择器',
      screenshot: './screenshots/color-picker.webp',
      schema: {
        componentName: 'ColorPicker',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
