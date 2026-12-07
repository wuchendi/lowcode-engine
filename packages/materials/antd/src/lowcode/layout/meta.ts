import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (layout); see https://ant.design/components/layout-cn
const meta = {
  componentName: 'Layout',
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
  docUrl: 'https://ant.design/components/layout-cn',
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
              "Whether contain Sider in children, don't have to assign it normally. Useful in ssr avoid style flickering",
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
        componentName: 'Layout',
        props: {},
        children: [
          {
            componentName: 'Layout.Header',
            props: {},
          },
          {
            componentName: 'Layout.Content',
            props: {
              style: {
                minHeight: '120px',
              },
            },
          },
          {
            componentName: 'Layout.Footer',
            props: {},
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
