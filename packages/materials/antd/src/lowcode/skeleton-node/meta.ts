import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (skeleton); see https://ant.design/components/skeleton-cn
const meta = {
  componentName: 'Skeleton.Node',
  title: {
    type: 'i18n',
    'zh-CN': '骨架屏 Node',
    'en-US': 'Skeleton Node',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '反馈',
    'en-US': 'Feedback',
  },
  docUrl: 'https://ant.design/components/skeleton-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'active',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示动画效果',
            'en-US': 'Show animation effect',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示动画效果',
            'en-US': 'Show animation effect',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
      nestingRule: {},
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '骨架屏 Node',
        'en-US': 'Skeleton Node',
      },
      screenshot: './screenshots/skeleton-node.webp',
      schema: {
        componentName: 'Skeleton.Node',
        props: {
          active: true,
        },
        children: [
          {
            componentName: 'Icon',
            props: {
              type: 'DotChartOutlined',
              style: {
                fontSize: '40px',
                color: '#bfbfbf',
              },
            },
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
