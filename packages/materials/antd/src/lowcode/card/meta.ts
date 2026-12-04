import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (card); see https://ant.design/components/card-cn
const meta = {
  componentName: 'Card',
  title: '卡片',
  group: 'Ant Design 组件',
  category: '数据展示',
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
            'en-US': 'actions',
          },
          tip: '卡片操作组，位置在卡片底部',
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
            'en-US': 'activeTabKey',
          },
          tip: '当前激活页签的 key',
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
            'en-US': 'cover',
          },
          tip: '卡片封面',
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
            'en-US': 'defaultActiveTabKey',
          },
          tip: '初始化选中页签的 key，如果没有设置 activeTabKey',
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
          tip: '卡片右上角的操作区域',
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
          tip: '鼠标移过时可浮起',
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
          tip: '当卡片内容还在加载中时，可以用 loading 展示一个占位',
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
            'en-US': 'size',
          },
          tip: 'card 的尺寸',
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
          tip: 'tab bar 上额外的元素',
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
            'en-US': 'tabList',
          },
          tip: '页签标题列表',
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'tabProps',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tabProps',
            'en-US': 'tabProps',
          },
          tip: 'Tabs',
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
            'en-US': 'title',
          },
          tip: '卡片标题',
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
            'en-US': 'type',
          },
          tip: '卡片类型，可设置为 inner 或 不设置',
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
          description: '页签切换的回调',
          template:
            "onTabChange(...args) {\n  // 页签切换的回调\n  console.log('onTabChange', ...args)\n}",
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
      title: '卡片',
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
