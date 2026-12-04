import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (grid); see https://ant.design/components/grid-cn
const meta = {
  componentName: 'Row',
  title: '栅格 Row',
  group: 'Ant Design 组件',
  category: '布局',
  docUrl: 'https://ant.design/components/grid-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'align',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '垂直对齐方式',
            'en-US': 'align',
          },
          tip: '垂直对齐方式',
        },
        setter: 'JsonSetter',
        supportVariable: true,
        defaultValue: 'top',
      },
      {
        name: 'gutter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '栅格间隔',
            'en-US': 'gutter',
          },
          tip: '栅格间隔，可以写成字符串CSS单位或支持响应式的对象写法来设置水平间隔 { xs: 8, sm: 16, md: 24}。或者使用数组形式同时设置 [水平间距, 垂直间距]',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'justify',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '水平排列方式',
            'en-US': 'justify',
          },
          tip: '水平排列方式',
        },
        setter: 'JsonSetter',
        supportVariable: true,
        defaultValue: 'start',
      },
      {
        name: 'wrap',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否自动换行',
            'en-US': 'wrap',
          },
          tip: '是否自动换行',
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
      title: '栅格 Row',
      screenshot: './screenshots/row.webp',
      schema: {
        componentName: 'Row',
        props: {
          gutter: 16,
        },
        children: [
          {
            componentName: 'Col',
            props: {
              span: 12,
            },
          },
          {
            componentName: 'Col',
            props: {
              span: 12,
            },
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
