import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (card); see https://antdv.com/components/card-cn
const meta = {
  componentName: 'ACard',
  title: {
    type: 'i18n',
    'zh-CN': '卡片',
    'en-US': 'Card',
  },
  description: {
    type: 'i18n',
    'zh-CN': '通用卡片容器',
    'en-US': 'Simple rectangular container.',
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
  docUrl: 'https://antdv.com/components/card-cn',
  devMode: 'proCode',
  configure: {
    props: [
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
        name: 'bodyStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '内容区域自定义样式',
            'en-US': 'bodyStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '内容区域自定义样式',
            'en-US': 'Inline style to apply to the card content',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'bordered',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否有边框',
            'en-US': 'bordered',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否有边框',
            'en-US': 'Toggles rendering of the border around the card',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
            'en-US':
              "Initial active TabPane's key, if activeTabKey is not set.",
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
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'headStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义标题区域样式',
            'en-US': 'headStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义标题区域样式',
            'en-US': 'Inline style to apply to the card head',
          },
        },
        setter: 'JsonSetter',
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
                title: 'default',
                value: 'default',
              },
              {
                title: 'small',
                value: 'small',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'default',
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
            'zh-CN': '页签标题列表, 可以通过 customTab(v3.0) 插槽自定义 tab',
            'en-US':
              "List of TabPane's head, Custom tabs with the customTab(v3.0) slot",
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
                    '() => ({"key":Math.random().toString(36).slice(2, 8),"tab":"标签"})',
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
                        name: 'tab',
                        title: {
                          type: 'i18n',
                          'zh-CN': '标题',
                          'en-US': 'Title',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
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
        setter: 'StringSetter',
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
            'en-US': 'The action list, shows at the bottom of the Card.',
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
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
      },
      {
        name: 'customTab',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'customTab',
            'en-US': 'Custom tabList tab',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 tabList tab 标签',
            'en-US': 'custom tabList tab',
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
          name: 'onTabChange',
          description: {
            type: 'i18n',
            'zh-CN': '页签切换的回调',
            'en-US': 'Callback when tab is switched',
          },
          template:
            "onTabChange(extParams) {\n  // Callback when tab is switched\n  console.log('onTabChange', extParams)\n}",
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
        componentName: 'ACard',
        props: {
          title: '卡片标题',
        },
        children: [
          {
            componentName: 'div',
            props: {},
            children: '卡片内容',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
