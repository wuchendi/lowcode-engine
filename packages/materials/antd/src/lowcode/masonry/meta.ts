import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (masonry); see https://ant.design/components/masonry-cn
const meta = {
  componentName: 'Masonry',
  title: {
    type: 'i18n',
    'zh-CN': '瀑布流',
    'en-US': 'Masonry',
  },
  description: {
    type: 'i18n',
    'zh-CN': '瀑布流布局组件，用于展示不同高度的内容。',
    'en-US':
      'A masonry layout component for displaying content with different heights.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '布局',
    'en-US': 'Layout',
  },
  docUrl: 'https://ant.design/components/masonry-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'columns',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列数',
            'en-US': 'Number of columns',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列数，可以是固定值或响应式配置',
            'en-US':
              'Number of columns, can be a fixed value or a responsive configuration',
          },
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 3,
      },
      {
        name: 'fresh',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否持续监听子项尺寸变化',
            'en-US': 'fresh',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否持续监听子项尺寸变化',
            'en-US':
              'Whether to continuously monitor the size changes of child items',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'gutter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '间距',
            'en-US': 'Spacing',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '间距，可以是固定值、响应式配置或水平垂直间距配置',
            'en-US':
              'Spacing, can be a fixed value, responsive configuration, or a configuration for horizontal and vertical spacing',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: '0',
      },
      {
        name: 'items',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '瀑布流项',
            'en-US': 'Masonry items',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '瀑布流项',
            'en-US': 'Masonry items',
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
                    '() => ({"key":Math.random().toString(36).slice(2, 8),"data":{},"children":"内容"})',
                },
                props: {
                  config: {
                    items: [
                      {
                        name: 'key',
                        title: {
                          type: 'i18n',
                          'zh-CN': '唯一标识',
                          'en-US': 'Key',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                      {
                        name: 'children',
                        title: {
                          type: 'i18n',
                          'zh-CN': '内容',
                          'en-US': 'Content',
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
                        name: 'column',
                        title: {
                          type: 'i18n',
                          'zh-CN': '所在列',
                          'en-US': 'Column',
                        },
                        setter: 'NumberSetter',
                      },
                      {
                        name: 'height',
                        title: {
                          type: 'i18n',
                          'zh-CN': '高度',
                          'en-US': 'Height',
                        },
                        setter: 'NumberSetter',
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
        name: 'itemRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义项渲染',
            'en-US': 'Custom item rendering function',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义项渲染',
            'en-US': 'Custom item rendering function',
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
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onLayoutChange',
          description: {
            type: 'i18n',
            'zh-CN': '列排序回调',
            'en-US': 'Callback for column sorting changes',
          },
          template:
            "onLayoutChange(...args) {\n  // Callback for column sorting changes\n  console.log('onLayoutChange', ...args)\n}",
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
        'zh-CN': '瀑布流',
        'en-US': 'Masonry',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'Masonry',
        props: {
          columns: 2,
          gutter: 16,
          items: [
            {
              key: '1',
              children: '内容一',
            },
            {
              key: '2',
              children: '内容二',
            },
            {
              key: '3',
              children: '内容三',
            },
          ],
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
