import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (tag); see https://ant.design/components/tag-cn
const meta = {
  componentName: 'Tag.CheckableTagGroup',
  title: {
    type: 'i18n',
    'zh-CN': '标签 CheckableTagGroup',
    'en-US': 'Tag CheckableTagGroup',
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
  docUrl: 'https://ant.design/components/tag-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'defaultValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '初始选中值',
            'en-US': 'Initial value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '初始选中值',
            'en-US': 'Initial value',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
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
            'zh-CN': '禁用选中',
            'en-US': 'Disable check/uncheck',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁用选中',
            'en-US': 'Disable check/uncheck',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'multiple',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '多选模式',
            'en-US': 'Multiple select mode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '多选模式',
            'en-US': 'Multiple select mode',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'options',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选项列表',
            'en-US': 'Option list',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '选项列表。对象类型的选项支持为每一项单独设置 className 和 style',
            'en-US':
              'Option list. Object options support per-item className and style.',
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
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选中值',
            'en-US': 'Value of checked tag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选中值',
            'en-US': 'Value of checked tag(s)',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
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
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '点击标签时触发的回调',
            'en-US': 'Callback when Tag is checked/unchecked',
          },
          template:
            "onChange(...args) {\n  // Callback when Tag is checked/unchecked\n  console.log('onChange', ...args)\n}",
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
        'zh-CN': '标签 CheckableTagGroup',
        'en-US': 'Tag CheckableTagGroup',
      },
      screenshot: './screenshots/tag-checkable-tag-group.webp',
      schema: {
        componentName: 'Tag.CheckableTagGroup',
        props: {
          options: [
            {
              label: '选项一',
              value: 'a',
            },
            {
              label: '选项二',
              value: 'b',
            },
          ],
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
