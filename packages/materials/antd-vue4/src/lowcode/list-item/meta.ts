import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (list); see https://antdv.com/components/list-cn
const meta = {
  componentName: 'AListItem',
  title: {
    type: 'i18n',
    'zh-CN': '列表 ListItem',
    'en-US': 'List ListItem',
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
  docUrl: 'https://antdv.com/components/list-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'actions',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列表操作组',
            'en-US': 'actions',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '列表操作组，根据 itemLayout 的不同, 位置在卡片底部或者最右侧',
            'en-US':
              'The actions content of list item. If itemLayout is vertical, shows the content on bottom, otherwise shows content on the far right.',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'extra',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '额外内容',
            'en-US': 'extra',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '额外内容, 通常用在 itemLayout 为 vertical 的情况下, 展示右侧内容; horizontal 展示在列表元素最右侧',
            'en-US':
              'The extra content of list item. If itemLayout is vertical, shows the content on right, otherwise shows content on the far right.',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
      nestingRule: {
        parentWhitelist: ['AList'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '列表 ListItem',
        'en-US': 'List ListItem',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'AListItem',
        children: [
          {
            componentName: 'div',
            props: {},
            children: '列表项',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
