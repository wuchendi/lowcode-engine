import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (color-picker); see https://ant.design/components/color-picker-cn
const meta = {
  componentName: 'ColorPicker',
  title: {
    type: 'i18n',
    'zh-CN': '颜色选择器',
    'en-US': 'ColorPicker',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于选择颜色。',
    'en-US': 'Used for color selection.',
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
            'en-US': 'Allow clearing color selected',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '允许清除选择的颜色',
            'en-US': 'Allow clearing color selected',
          },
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
            'en-US': 'Configuration for popup arrow',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '配置弹出的箭头',
            'en-US': 'Configuration for popup arrow',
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
        defaultValue: true,
      },
      {
        name: 'defaultValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '颜色默认的值',
            'en-US': 'Default value of color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '颜色默认的值',
            'en-US': 'Default value of color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
      },
      {
        name: 'defaultFormat',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '颜色格式默认的值',
            'en-US': 'Default format of color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '颜色格式默认的值',
            'en-US': 'Default format of color',
          },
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
            'en-US': 'Disable ColorPicker',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁用颜色选择器',
            'en-US': 'Disable ColorPicker',
          },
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
            'en-US': 'Disable Alpha',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁用透明度',
            'en-US': 'Disable Alpha',
          },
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
            'en-US': 'Disable format of color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁用选择颜色格式',
            'en-US': 'Disable format of color',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '关闭后是否销毁弹窗',
            'en-US': 'Whether destroy dom when close',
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
            'zh-CN': '颜色格式',
            'en-US': 'Format of color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '颜色格式',
            'en-US': 'Format of color',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '选择器模式，用于配置单色与渐变',
            'en-US': 'Configure single or gradient color',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'open',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示弹出窗口',
            'en-US': 'Whether to show popup',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示弹出窗口',
            'en-US': 'Whether to show popup',
          },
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
            'en-US': 'Preset colors',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '预设的颜色',
            'en-US': 'Preset colors',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: {
                componentName: 'ObjectSetter',
                initialValue: {
                  label: '预设',
                  colors: ['#1677ff', '#52c41a'],
                },
                props: {
                  config: {
                    items: [
                      {
                        name: 'label',
                        title: {
                          type: 'i18n',
                          'zh-CN': '文本',
                          'en-US': 'Label',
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
                        isRequired: true,
                      },
                      {
                        name: 'colors',
                        title: {
                          type: 'i18n',
                          'zh-CN': '颜色',
                          'en-US': 'Colors',
                        },
                        setter: [
                          {
                            componentName: 'ArraySetter',
                            props: {
                              itemSetter: 'ColorSetter',
                            },
                          },
                          {
                            componentName: 'JsonSetter',
                          },
                        ],
                        isRequired: true,
                      },
                      {
                        name: 'defaultOpen',
                        title: {
                          type: 'i18n',
                          'zh-CN': '默认展开',
                          'en-US': 'Default open',
                        },
                        setter: 'BoolSetter',
                      },
                    ],
                  },
                },
              },
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'placement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '弹出窗口的位置',
            'en-US': 'Placement of popup',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '弹出窗口的位置',
            'en-US': 'Placement of popup',
          },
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
            'en-US': 'Custom Render Panel',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义渲染面板',
            'en-US': 'Custom Render Panel',
          },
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
            'en-US': 'Show color text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '显示颜色文本',
            'en-US': 'Show color text',
          },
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
            'en-US': 'The trigger size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置触发器大小',
            'en-US': 'Setting the trigger size',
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
        defaultValue: 'medium',
      },
      {
        name: 'trigger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '颜色选择器的触发模式',
            'en-US': 'ColorPicker trigger mode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '颜色选择器的触发模式',
            'en-US': 'ColorPicker trigger mode',
          },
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
            'en-US': 'Value of color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '颜色的值',
            'en-US': 'Value of color',
          },
        },
        setter: 'ColorSetter',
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
            'zh-CN': '颜色变化的回调',
            'en-US': 'Callback when value is changed',
          },
          template:
            "onChange(...args) {\n  // Callback when value is changed\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onChangeComplete',
          description: {
            type: 'i18n',
            'zh-CN':
              '颜色选择完成的回调，通过 onChangeComplete 对 value 受控时拖拽不会改变展示颜色',
            'en-US':
              'Called when color pick ends. Will not change the display color when value controlled by onChangeComplete',
          },
          template:
            "onChangeComplete(...args) {\n  // Called when color pick ends. Will not change the display color when value controlled by onChangeComplete\n  console.log('onChangeComplete', ...args)\n}",
        },
        {
          name: 'onFormatChange',
          description: {
            type: 'i18n',
            'zh-CN': '颜色格式变化的回调',
            'en-US': 'Callback when format is changed',
          },
          template:
            "onFormatChange(...args) {\n  // Callback when format is changed\n  console.log('onFormatChange', ...args)\n}",
        },
        {
          name: 'onOpenChange',
          description: {
            type: 'i18n',
            'zh-CN': '当 open 被改变时的回调',
            'en-US': 'Callback when open is changed',
          },
          template:
            "onOpenChange(...args) {\n  // Callback when open is changed\n  console.log('onOpenChange', ...args)\n}",
        },
        {
          name: 'onClear',
          description: {
            type: 'i18n',
            'zh-CN': '清除的回调',
            'en-US': 'Called when clear',
          },
          template:
            "onClear(...args) {\n  // Called when clear\n  console.log('onClear', ...args)\n}",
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
        'zh-CN': '颜色选择器',
        'en-US': 'ColorPicker',
      },
      screenshot: './screenshots/color-picker.webp',
      schema: {
        componentName: 'ColorPicker',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
