import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (layout); see https://1x.antdv.com/components/layout-cn/
const meta = {
  componentName: 'ALayout',
  title: {
    type: 'i18n',
    'zh-CN': '布局',
    'en-US': 'Layout',
  },
  description: {
    type: 'i18n',
    'zh-CN': '协助进行页面级整体布局。',
    'en-US': 'Handling the overall layout of a page.',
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
  docUrl: 'https://1x.antdv.com/components/layout-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'hasSider',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表示子元素里有 Sider',
            'en-US': 'hasSider',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '表示子元素里有 Sider，一般不用指定。可用于服务端渲染时避免样式闪动',
            'en-US':
              "whether contain Sider in children, don't have to assign it normally. Useful in ssr avoid style flickering",
          },
        },
        setter: 'BoolSetter',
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
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '布局',
        'en-US': 'Layout',
      },
      screenshot: './screenshots/layout.webp',
      schema: {
        componentName: 'ALayout',
        children: [
          {
            componentName: 'ALayoutHeader',
            props: {
              style: {
                color: '#fff',
              },
            },
            children: 'Header',
          },
          {
            componentName: 'ALayoutContent',
            props: {
              style: {
                minHeight: '120px',
                padding: '24px 50px',
              },
            },
            children: 'Content',
          },
          {
            componentName: 'ALayoutFooter',
            props: {},
            children: 'Footer',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
