import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (card); see https://element-plus.org/zh-CN/component/card.html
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
    'zh-CN': '数据展示',
    'en-US': 'Data',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/card.html',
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
            'zh-CN':
              '卡片的标题你既可以通过设置 header 来修改标题，也可以通过 slot#header 传入 DOM 节点',
            'en-US':
              'title of the card. Also accepts a DOM passed by slot#header',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'footer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'footer',
            'en-US': 'Footer of the card',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'footer of the card. Also accepts a DOM passed by slot#footer',
            'en-US':
              'footer of the card. Also accepts a DOM passed by slot#footer',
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
            'zh-CN': 'body 的 CSS 样式',
            'en-US': 'bodyStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'body 的 CSS 样式',
            'en-US': 'CSS style of card body',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'headerClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'headerClass',
            'en-US': 'headerClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'custom class name of card header',
            'en-US': 'custom class name of card header',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'bodyClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'bodyClass',
            'en-US': 'bodyClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'custom class name of card body',
            'en-US': 'custom class name of card body',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'footerClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'footerClass',
            'en-US': 'footerClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'custom class name of card footer',
            'en-US': 'custom class name of card footer',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'shadow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '卡片阴影显示时机',
            'en-US': 'shadow',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '卡片阴影显示时机',
            'en-US': 'when to show card shadows',
          },
        },
        setter: 'StringSetter',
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
