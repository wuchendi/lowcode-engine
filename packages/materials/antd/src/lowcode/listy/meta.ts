import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (listy); see https://ant.design/components/listy-cn
const meta = {
  componentName: 'Listy',
  title: {
    type: 'i18n',
    'zh-CN': '虚拟列表',
    'en-US': 'Listy',
  },
  description: {
    type: 'i18n',
    'zh-CN': '高性能列表，支持分组，并可为长列表开启虚拟滚动。',
    'en-US':
      'A high-performance list that supports grouping and can virtualize long data sets.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data Display',
  },
  docUrl: 'https://ant.design/components/listy-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'group',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '分组配置',
            'en-US': 'Grouping config',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '分组配置，见下方 Group',
            'en-US': 'Grouping config, see Group below',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'height',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '滚动容器高度',
            'en-US': 'height',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '滚动容器高度，内容超出后滚动',
            'en-US':
              'Height of the scroll container; content scrolls when it overflows',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'itemRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '渲染单行',
            'en-US': 'Render a single row',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '渲染单行',
            'en-US': 'Render a single row',
          },
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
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
      {
        name: 'items',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列表数据源',
            'en-US': 'items',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列表数据源',
            'en-US': 'Data source of the list',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'rowHoverable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'rowHoverable',
            'en-US': 'Whether rows are hoverable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列表行是否开启 hover 交互',
            'en-US': 'Whether rows are hoverable',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'rowKey',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '每一项的唯一键',
            'en-US': 'rowKey',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '每一项的唯一键，字段名或取值函数',
            'en-US': 'Unique key of an item, a field name or a getter',
          },
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'scrollWidth',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '内容的横向滚动宽度',
            'en-US': 'scrollWidth',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '内容的横向滚动宽度，超出容器宽度时可横向滚动，仅在 virtual 下生效',
            'en-US':
              'Horizontal scroll width of the content; scrolls horizontally when it exceeds the container, only works with virtual',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'sticky',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '分组标题是否吸顶',
            'en-US': 'sticky',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '分组标题是否吸顶',
            'en-US': 'Whether group headers stick to the top',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'virtual',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启虚拟滚动',
            'en-US': 'virtual',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启虚拟滚动，仅渲染视口内的行，需配合 height 使用',
            'en-US':
              'Whether to enable virtual scrolling, rendering only rows in view, requires height',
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
      events: [
        {
          name: 'onScroll',
          description: {
            type: 'i18n',
            'zh-CN': '原生滚动事件回调',
            'en-US': 'Native scroll event handler',
          },
          template:
            "onScroll(...args) {\n  // Native scroll event handler\n  console.log('onScroll', ...args)\n}",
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
        'zh-CN': '虚拟列表',
        'en-US': 'Listy',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'Listy',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
