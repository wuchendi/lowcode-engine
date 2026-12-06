import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (skeleton); see https://ant.design/components/skeleton-cn
const meta = {
  componentName: 'Skeleton',
  title: {
    type: 'i18n',
    'zh-CN': '骨架屏',
    'en-US': 'Skeleton',
  },
  description: {
    type: 'i18n',
    'zh-CN': '在需要等待加载内容的位置提供一个占位图形组合。',
    'en-US':
      "Provide a placeholder while you wait for content to load, or to visualize content that doesn't exist yet.",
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
      {
        name: 'avatar',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示头像占位图',
            'en-US': 'Show avatar placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示头像占位图',
            'en-US': 'Show avatar placeholder',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '为 true 时',
            'en-US': 'loading',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '为 true 时，显示占位图。反之则直接展示子组件',
            'en-US': 'Display the skeleton when true',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'paragraph',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示段落占位图',
            'en-US': 'Show paragraph placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示段落占位图',
            'en-US': 'Show paragraph placeholder',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'round',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '为 true 时',
            'en-US': 'round',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '为 true 时，段落和标题显示圆角',
            'en-US': 'Show paragraph and title radius when true',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示标题占位图',
            'en-US': 'Show title placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示标题占位图',
            'en-US': 'Show title placeholder',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
        'zh-CN': '骨架屏',
        'en-US': 'Skeleton',
      },
      screenshot: './screenshots/skeleton.webp',
      schema: {
        componentName: 'Skeleton',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
