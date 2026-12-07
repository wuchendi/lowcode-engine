import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (layout); see https://element-plus.org/zh-CN/component/layout.html
const meta = {
  componentName: 'ElRow',
  title: {
    type: 'i18n',
    'zh-CN': '布局 Row',
    'en-US': 'Layout Row',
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
        name: 'gutter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '栅格间隔',
            'en-US': 'Grid spacing',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '栅格间隔',
            'en-US': 'grid spacing',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'justify',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'justify',
            'en-US': 'justify',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'flex 布局下的水平排列方式',
            'en-US': 'horizontal alignment of flex layout',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'start',
                value: 'start',
              },
              {
                title: 'end',
                value: 'end',
              },
              {
                title: 'center',
                value: 'center',
              },
              {
                title: 'space-around',
                value: 'space-around',
              },
              {
                title: 'space-between',
                value: 'space-between',
              },
              {
                title: 'space-evenly',
                value: 'space-evenly',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'start',
      },
      {
        name: 'align',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'align',
            'en-US': 'align',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'flex 布局下的垂直排列方式',
            'en-US': 'vertical alignment of flex layout',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'top',
                value: 'top',
              },
              {
                title: 'middle',
                value: 'middle',
              },
              {
                title: 'bottom',
                value: 'bottom',
              },
            ],
          },
        },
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
        'zh-CN': '布局 Row',
        'en-US': 'Layout Row',
      },
      screenshot: './screenshots/row.webp',
      schema: {
        componentName: 'ElRow',
        children: [
          {
            componentName: 'ElCol',
            props: {
              span: 12,
            },
            children: [
              {
                componentName: 'div',
                props: {},
                children: 'col-12',
              },
            ],
          },
          {
            componentName: 'ElCol',
            props: {
              span: 12,
            },
            children: [
              {
                componentName: 'div',
                props: {},
                children: 'col-12',
              },
            ],
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
