import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (listy); see https://ant.design/components/listy-cn
const meta = {
  componentName: 'Listy',
  title: '虚拟列表',
  group: 'Ant Design 组件',
  category: '数据展示',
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
            'en-US': 'group',
          },
          tip: '分组配置，见下方 Group',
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
          tip: '滚动容器高度，内容超出后滚动',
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
            'en-US': 'itemRender',
          },
          tip: '渲染单行',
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
          tip: '列表数据源',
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
            'en-US': 'rowHoverable',
          },
          tip: '列表行是否开启 hover 交互',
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
          tip: '每一项的唯一键，字段名或取值函数',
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
          tip: '内容的横向滚动宽度，超出容器宽度时可横向滚动，仅在 virtual 下生效',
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
          tip: '分组标题是否吸顶',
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
          tip: '是否开启虚拟滚动，仅渲染视口内的行，需配合 height 使用',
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
          description: '原生滚动事件回调',
          template:
            "onScroll(...args) {\n  // 原生滚动事件回调\n  console.log('onScroll', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '虚拟列表',
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'Listy',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
