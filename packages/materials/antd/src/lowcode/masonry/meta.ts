import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (masonry); see https://ant.design/components/masonry-cn
const meta = {
  componentName: 'Masonry',
  title: '瀑布流',
  group: 'Ant Design 组件',
  category: '布局',
  docUrl: 'https://ant.design/components/masonry-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'columns',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列数',
            'en-US': 'columns',
          },
          tip: '列数，可以是固定值或响应式配置',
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
        defaultValue: 3,
      },
      {
        name: 'fresh',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否持续监听子项尺寸变化',
            'en-US': 'fresh',
          },
          tip: '是否持续监听子项尺寸变化',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'gutter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '间距',
            'en-US': 'gutter',
          },
          tip: '间距，可以是固定值、响应式配置或水平垂直间距配置',
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: '0',
      },
      {
        name: 'items',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '瀑布流项',
            'en-US': 'items',
          },
          tip: '瀑布流项',
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'itemRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义项渲染',
            'en-US': 'itemRender',
          },
          tip: '自定义项渲染',
        },
        setter: [
          {
            componentName: 'FunctionSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
        supportVariable: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onLayoutChange',
          description: '列排序回调',
          template:
            "onLayoutChange(...args) {\n  // 列排序回调\n  console.log('onLayoutChange', ...args)\n}",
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
      title: '瀑布流',
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'Masonry',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
