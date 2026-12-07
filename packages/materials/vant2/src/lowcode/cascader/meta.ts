import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (cascader); see https://vant-ui.github.io/vant/v2/#/zh-CN/cascader
const meta = {
  componentName: 'VanCascader',
  title: {
    type: 'i18n',
    'zh-CN': '级联选择',
    'en-US': 'Cascader',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '级联选择框，用于多层级数据的选择，典型场景为省市区选择，2.12 版本开始支持此组件。',
    'en-US': 'Cascader',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '表单组件',
    'en-US': 'Form Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/v2/#/zh-CN/cascader',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '顶部标题',
            'en-US': 'Title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '顶部标题',
            'en-US': 'Title',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选中项的值',
            'en-US': 'Value of selected option',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选中项的值',
            'en-US': 'Value of selected option',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'options',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '可选项数据源',
            'en-US': 'Options',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可选项数据源',
            'en-US': 'Options',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: {
                componentName: 'ObjectSetter',
                initialValue: {
                  type: 'JSFunction',
                  value:
                    '() => ({"text":"选项","value":Math.random().toString(36).slice(2, 8)})',
                },
                props: {
                  config: {
                    items: [
                      {
                        name: 'text',
                        title: {
                          type: 'i18n',
                          'zh-CN': '文本',
                          'en-US': 'Text',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                      {
                        name: 'value',
                        title: {
                          type: 'i18n',
                          'zh-CN': '值',
                          'en-US': 'Value',
                        },
                        setter: [
                          {
                            componentName: 'StringSetter',
                          },
                          {
                            componentName: 'NumberSetter',
                          },
                        ],
                        isRequired: true,
                      },
                      {
                        name: 'color',
                        title: {
                          type: 'i18n',
                          'zh-CN': '颜色',
                          'en-US': 'Color',
                        },
                        setter: 'ColorSetter',
                      },
                      {
                        name: 'disabled',
                        title: {
                          type: 'i18n',
                          'zh-CN': '是否禁用',
                          'en-US': 'Disabled',
                        },
                        setter: 'BoolSetter',
                      },
                    ],
                  },
                },
              },
              childrenKey: 'children',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '未选中时的提示文案',
            'en-US': 'Placeholder of unselected tab',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '未选中时的提示文案',
            'en-US': 'Placeholder of unselected tab',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'activeColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选中状态的高亮颜色',
            'en-US': 'Active color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选中状态的高亮颜色',
            'en-US': 'Active color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#ee0a24',
      },
      {
        name: 'closeable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示关闭图标',
            'en-US': 'closeable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示关闭图标',
            'en-US': 'Whether to show close icon',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'showHeader',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示标题栏',
            'en-US': 'Whether to show header',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示标题栏',
            'en-US': 'Whether to show header',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'fieldNames',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'fieldNames',
            'en-US': 'fieldNames',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 options 结构中的字段',
            'en-US': 'Custom the fields of options',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'option',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义选项文字',
            'en-US': 'Custom option text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义选项文字',
            'en-US': 'Custom option text',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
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
            'zh-CN': '选中项变化时触发',
            'en-US': 'Emitted when active option changed',
          },
          template:
            "onChange(extParams) {\n  // Emitted when active option changed\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onFinish',
          description: {
            type: 'i18n',
            'zh-CN': '全部选项选择完成后触发',
            'en-US': 'Emitted when all options is selected',
          },
          template:
            "onFinish(extParams) {\n  // Emitted when all options is selected\n  console.log('onFinish', extParams)\n}",
        },
        {
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': '点击关闭图标时触发',
            'en-US': 'Emitted when the close icon is clicked',
          },
          template:
            "onClose(extParams) {\n  // Emitted when the close icon is clicked\n  console.log('onClose', extParams)\n}",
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
        'zh-CN': '级联选择',
        'en-US': 'Cascader',
      },
      screenshot: './screenshots/cascader.webp',
      schema: {
        componentName: 'VanCascader',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
