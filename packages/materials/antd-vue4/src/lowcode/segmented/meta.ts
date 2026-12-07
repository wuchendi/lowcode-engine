import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (segmented); see https://antdv.com/components/segmented-cn
const meta = {
  componentName: 'ASegmented',
  title: {
    type: 'i18n',
    'zh-CN': '分段控制器',
    'en-US': 'Segmented',
  },
  description: {
    type: 'i18n',
    'zh-CN': '分段控制器。',
    'en-US': 'Segmented Controls.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data Display',
  },
  docUrl: 'https://antdv.com/components/segmented-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'block',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '将宽度调整为父元素宽度的选项',
            'en-US': 'block',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '将宽度调整为父元素宽度的选项',
            'en-US': "Option to fit width to its parent\\'s width",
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
            'zh-CN': '是否禁用',
            'en-US': 'Disable all segments',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'Disable all segments',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'options',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数据化配置选项内容',
            'en-US': 'Children optional',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '数据化配置选项内容',
            'en-US': 'Set children optional',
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
                    '() => ({"label":"选项","value":Math.random().toString(36).slice(2, 8)})',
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
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '控件尺寸',
            'en-US': 'size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '控件尺寸',
            'en-US': 'The size of the Segmented.',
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
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前选中的值',
            'en-US': 'Currently selected value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前选中的值',
            'en-US': 'Currently selected value',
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
        name: 'label',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '使用插槽自定义 label',
            'en-US': 'Custom label by slot',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '使用插槽自定义 label',
            'en-US': 'custom label by slot',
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
            'zh-CN': '选项变化时的回调函数',
            'en-US':
              'The callback function that is triggered when the state changes',
          },
          template:
            "onChange(extParams) {\n  // The callback function that is triggered when the state changes\n  console.log('onChange', extParams)\n}",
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
        'zh-CN': '分段控制器',
        'en-US': 'Segmented',
      },
      screenshot: './screenshots/segmented.webp',
      schema: {
        componentName: 'ASegmented',
        props: {
          value: '',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
