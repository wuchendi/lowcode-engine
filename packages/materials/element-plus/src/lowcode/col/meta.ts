import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (layout); see https://element-plus.org/zh-CN/component/layout.html
const meta = {
  componentName: 'ElCol',
  title: {
    type: 'i18n',
    'zh-CN': '布局 Col',
    'en-US': 'Layout Col',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '基础组件',
    'en-US': 'Basic',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/layout.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'span',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '栅格占据的列数',
            'en-US': 'span',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '栅格占据的列数',
            'en-US': 'number of column the grid spans',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 24,
      },
      {
        name: 'offset',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '栅格左侧的间隔格数',
            'en-US': 'offset',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '栅格左侧的间隔格数',
            'en-US': 'number of spacing on the left side of the grid',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '栅格向右移动格数',
            'en-US': 'number of columns that grid moves to the right',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '栅格向左移动格数',
            'en-US': 'number of columns that grid moves to the left',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'xs',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'xs',
            'en-US': 'xs',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '&lt;768px 响应式栅格数或者栅格属性对象',
            'en-US': '<768px Responsive columns or column props object',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '≥768px 响应式栅格数或者栅格属性对象',
            'en-US': '≥768px Responsive columns or column props object',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '≥992px 响应式栅格数或者栅格属性对象',
            'en-US': '≥992px Responsive columns or column props object',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '≥1200px 响应式栅格数或者栅格属性对象',
            'en-US': '≥1200px Responsive columns or column props object',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '≥1920px 响应式栅格数或者栅格属性对象',
            'en-US': '≥1920px Responsive columns or column props object',
          },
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
        name: 'tag',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义元素标签',
            'en-US': 'Custom element tag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义元素标签',
            'en-US': 'custom element tag',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'div',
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
        'zh-CN': '布局 Col',
        'en-US': 'Layout Col',
      },
      screenshot: './screenshots/col.webp',
      schema: {
        componentName: 'ElCol',
        props: {
          span: 12,
        },
        children: [
          {
            componentName: 'div',
            props: {},
            children: 'col',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
