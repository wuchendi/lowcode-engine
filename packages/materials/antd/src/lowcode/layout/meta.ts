import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (layout); see https://ant.design/components/layout-cn
const meta = {
  componentName: 'Layout',
  title: '布局',
  group: 'Ant Design 组件',
  category: '布局',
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
          tip: '表示子元素里有 Sider，一般不用指定。可用于服务端渲染时避免样式闪动',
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
      title: '布局',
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
