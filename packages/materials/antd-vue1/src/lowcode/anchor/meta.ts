import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (anchor); see https://1x.antdv.com/components/anchor-cn/
const meta = {
  componentName: 'AAnchor',
  title: {
    type: 'i18n',
    'zh-CN': '锚点',
    'en-US': 'Anchor',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于跳转到页面指定位置。',
    'en-US': 'Hyperlinks to scroll on one page.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '导航',
    'en-US': 'Navigation',
  },
  docUrl: 'https://1x.antdv.com/components/anchor-cn/',
  devMode: 'proCode',
  configure: {
    props: [],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onClick',
          description: {
            type: 'i18n',
            'zh-CN': 'click 事件的 handler',
            'en-US': 'set the handler to handle click event',
          },
          template:
            "onClick(extParams) {\n  // set the handler to handle click event\n  console.log('onClick', extParams)\n}",
        },
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '监听锚点链接改变',
            'en-US': 'Listening for anchor link change',
          },
          template:
            "onChange(extParams) {\n  // Listening for anchor link change\n  console.log('onChange', extParams)\n}",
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
        'zh-CN': '锚点',
        'en-US': 'Anchor',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'AAnchor',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
