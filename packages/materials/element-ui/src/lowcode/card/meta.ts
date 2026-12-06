import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (card); see https://element.eleme.cn/#/zh-CN/component/card
const meta = {
  componentName: 'ElCard',
  title: {
    type: 'i18n',
    'zh-CN': '卡片',
    'en-US': 'Card',
  },
  description: {
    type: 'i18n',
    'zh-CN': '将信息聚合在卡片容器中展示。',
    'en-US': 'Integrate information in a card container.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '其他',
    'en-US': 'Others',
  },
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/card',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'header',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'header',
            'en-US': 'Title of the card',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置 header，也可以通过 slot#header 传入 DOM',
            'en-US':
              'title of the card. Also accepts a DOM passed by slot#header',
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
            'zh-CN': 'body 的样式',
            'en-US': 'CSS style of body',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置 body 的样式',
            'en-US': 'CSS style of body',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'shadow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '阴影显示时机',
            'en-US': 'shadow',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置阴影显示时机',
            'en-US': 'when to show card shadows',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'always',
                value: 'always',
              },
              {
                title: 'hover',
                value: 'hover',
              },
              {
                title: 'never',
                value: 'never',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'always',
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [],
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
        componentName: 'ElCard',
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
