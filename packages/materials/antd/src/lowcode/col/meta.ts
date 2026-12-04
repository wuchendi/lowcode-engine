import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (grid); see https://ant.design/components/grid-cn
const meta = {
  componentName: 'Col',
  title: '栅格 Col',
  group: 'Ant Design 组件',
  category: '布局',
  docUrl: 'https://ant.design/components/grid-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'flex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'flex 布局属性',
            'en-US': 'flex',
          },
          tip: "flex 布局属性。数字类型对应 'flex: n n auto'；字符串类型直接透传（例如纯数字字符串 'n' 对应 'flex: n 1 0'）",
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'offset',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '栅格左侧的间隔格数',
            'en-US': 'offset',
          },
          tip: '栅格左侧的间隔格数，间隔内不可以有栅格',
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'order',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '栅格顺序',
            'en-US': 'order',
          },
          tip: '栅格顺序',
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'pull',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '栅格向左移动格数',
            'en-US': 'pull',
          },
          tip: '栅格向左移动格数',
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'push',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '栅格向右移动格数',
            'en-US': 'push',
          },
          tip: '栅格向右移动格数',
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'span',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '栅格占位格数',
            'en-US': 'span',
          },
          tip: '栅格占位格数，为 0 时相当于 display: none',
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'xs',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'xs',
            'en-US': 'xs',
          },
          tip: '窗口宽度 < 576px 响应式栅格，可为栅格数或一个包含其他属性的对象',
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'sm',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'sm',
            'en-US': 'sm',
          },
          tip: '窗口宽度 ≥ 576px 响应式栅格，可为栅格数或一个包含其他属性的对象',
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'md',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'md',
            'en-US': 'md',
          },
          tip: '窗口宽度 ≥ 768px 响应式栅格，可为栅格数或一个包含其他属性的对象',
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'lg',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'lg',
            'en-US': 'lg',
          },
          tip: '窗口宽度 ≥ 992px 响应式栅格，可为栅格数或一个包含其他属性的对象',
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'xl',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'xl',
            'en-US': 'xl',
          },
          tip: '窗口宽度 ≥ 1200px 响应式栅格，可为栅格数或一个包含其他属性的对象',
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'xxl',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'xxl',
            'en-US': 'xxl',
          },
          tip: '窗口宽度 ≥ 1600px 响应式栅格，可为栅格数或一个包含其他属性的对象',
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'xxxl',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'xxxl',
            'en-US': 'xxxl',
          },
          tip: '窗口宽度 ≥ 1920px 响应式栅格，可为栅格数或一个包含其他属性的对象',
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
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
      title: '栅格 Col',
      screenshot: './screenshots/col.webp',
      schema: {
        componentName: 'Col',
        props: {
          span: 12,
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
