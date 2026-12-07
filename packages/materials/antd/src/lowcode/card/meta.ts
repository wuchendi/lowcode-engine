import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (card); see https://ant.design/components/card-cn
const meta = {
  componentName: 'Card',
  title: {
    type: 'i18n',
    'zh-CN': '卡片',
    'en-US': 'Card',
  },
  description: {
    type: 'i18n',
    'zh-CN': '通用卡片容器。',
    'en-US': 'A container for displaying information.',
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
  docUrl: 'https://ant.design/components/card-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'actions',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '卡片操作组',
            'en-US': 'The action list',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '卡片操作组，位置在卡片底部',
            'en-US': 'The action list, shows at the bottom of the Card',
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
        name: 'activeTabKey',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前激活页签的 key',
            'en-US': "Current TabPane's key",
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前激活页签的 key',
            'en-US': "Current TabPane's key",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'variant',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '形态变体',
            'en-US': 'Variants of Card',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '形态变体',
            'en-US': 'Variants of Card',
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
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'outlined',
      },
      {
        name: 'cover',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '卡片封面',
            'en-US': 'Card cover',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '卡片封面',
            'en-US': 'Card cover',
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
        name: 'defaultActiveTabKey',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '初始化选中页签的 key',
            'en-US': "Initial active TabPane's key",
          },
          tip: {
            type: 'i18n',
            'zh-CN': '初始化选中页签的 key，如果没有设置 activeTabKey',
            'en-US': "Initial active TabPane's key, if activeTabKey is not set",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'extra',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '卡片右上角的操作区域',
            'en-US': 'extra',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '卡片右上角的操作区域',
            'en-US': 'Content to render in the top-right corner of the card',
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
        name: 'hoverable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '鼠标移过时可浮起',
            'en-US': 'hoverable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '鼠标移过时可浮起',
            'en-US': 'Lift up when hovering card',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当卡片内容还在加载中时',
            'en-US': 'loading',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当卡片内容还在加载中时，可以用 loading 展示一个占位',
            'en-US':
              'Shows a loading indicator while the contents of the card are being fetched',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'card 的尺寸',
            'en-US': 'Size of card',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'card 的尺寸',
            'en-US': 'Size of card',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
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
        name: 'tabBarExtraContent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tab bar 上额外的元素',
            'en-US': 'tabBarExtraContent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'tab bar 上额外的元素',
            'en-US': 'Extra content in tab bar',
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
        name: 'tabList',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '页签标题列表',
            'en-US': "List of TabPane's head",
          },
          tip: {
            type: 'i18n',
            'zh-CN': '页签标题列表',
            'en-US': "List of TabPane's head",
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
                    '() => ({"key":Math.random().toString(36).slice(2, 8),"label":"标签"})',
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
                        name: 'icon',
                        title: {
                          type: 'i18n',
                          'zh-CN': '图标',
                          'en-US': 'Icon',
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
                        ],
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
        name: 'tabProps',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tabProps',
            'en-US': 'Tabs',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Tabs',
            'en-US': 'Tabs',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '卡片标题',
            'en-US': 'Card title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '卡片标题',
            'en-US': 'Card title',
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
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '卡片类型',
            'en-US': 'Card style type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '卡片类型，可设置为 inner 或 不设置',
            'en-US': 'Card style type, can be set to inner or not set',
          },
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
          name: 'onTabChange',
          description: {
            type: 'i18n',
            'zh-CN': '页签切换的回调',
            'en-US': 'Callback when tab is switched',
          },
          template:
            "onTabChange(...args) {\n  // Callback when tab is switched\n  console.log('onTabChange', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '卡片',
        'en-US': 'Card',
      },
      screenshot: './screenshots/card.webp',
      schema: {
        componentName: 'Card',
        props: {
          title: '卡片标题',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
