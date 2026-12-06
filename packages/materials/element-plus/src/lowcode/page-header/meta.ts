import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (page-header); see https://element-plus.org/zh-CN/component/page-header.html
const meta = {
  componentName: 'ElPageHeader',
  title: {
    type: 'i18n',
    'zh-CN': '页头',
    'en-US': 'Page',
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
  docUrl: 'https://element-plus.org/zh-CN/component/page-header.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'icon',
            'en-US': 'icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Page Header 的图标 Icon 组件',
            'en-US': 'icon component of page header',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element-plus',
              component: 'ElSvgIcon',
              nameProp: 'name',
              wrapper: 'ElIcon',
            },
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'title',
            'en-US': 'title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Page Header 的主标题，默认是 Back (内置 a11y)',
            'en-US':
              'main title of page header, default is Back that built-in a11y',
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
            'zh-CN': 'content',
            'en-US': 'Content of page header',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Page Header 的内容',
            'en-US': 'content of page header',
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
            'zh-CN': '扩展设置',
            'en-US': 'Extra',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '扩展设置',
            'en-US': 'extra',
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
        name: 'breadcrumb',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '面包屑导航内容',
            'en-US': 'Content as breadcrumb',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '面包屑导航内容',
            'en-US': 'content as breadcrumb',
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
          name: 'onBack',
          description: {
            type: 'i18n',
            'zh-CN': '点击左侧区域触发',
            'en-US': 'triggers when right side is clicked',
          },
          template:
            "onBack(...args, extParams) {\n  // triggers when right side is clicked\n  console.log('onBack', ...args)\n}",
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
        'zh-CN': '页头',
        'en-US': 'Page',
      },
      screenshot: './screenshots/page-header.webp',
      schema: {
        componentName: 'ElPageHeader',
        props: {},
        children: '页头',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
