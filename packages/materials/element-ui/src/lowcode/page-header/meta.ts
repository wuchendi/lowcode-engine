import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (page-header); see https://element.eleme.cn/#/zh-CN/component/page-header
const meta = {
  componentName: 'ElPageHeader',
  title: {
    type: 'i18n',
    'zh-CN': '页头',
    'en-US': 'PageHeader',
  },
  description: {
    type: 'i18n',
    'zh-CN': '如果页面的路径比较简单，推荐使用页头组件而非面包屑组件。',
    'en-US':
      'If path of the page is simple, it is recommended to use PageHeader instead of the Breadcrumb.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '导航组件',
    'en-US': 'Navigation',
  },
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/page-header',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标题',
            'en-US': 'Main title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题',
            'en-US': 'main title',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'content',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '内容',
            'en-US': 'Content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '内容',
            'en-US': 'content',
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
          name: 'onBack',
          description: {
            type: 'i18n',
            'zh-CN': '点击左侧区域触发',
            'en-US': 'triggers when right side is clicked',
          },
          template:
            "onBack(extParams) {\n  // triggers when right side is clicked\n  console.log('onBack', extParams)\n}",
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
        'zh-CN': '页头',
        'en-US': 'PageHeader',
      },
      screenshot: './screenshots/page-header.webp',
      schema: {
        componentName: 'ElPageHeader',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
