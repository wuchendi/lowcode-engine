import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (container); see https://element.eleme.cn/#/zh-CN/component/container
const meta = {
  componentName: 'ElContainer',
  title: {
    type: 'i18n',
    'zh-CN': '布局容器',
    'en-US': 'Container',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于布局的容器组件，方便快速搭建页面的基本结构：',
    'en-US':
      'Container components for scaffolding basic structure of the page:',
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/container',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'direction',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '子元素的排列方向',
            'en-US': 'direction',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '子元素的排列方向',
            'en-US': 'layout direction for child elements',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'horizontal',
                value: 'horizontal',
              },
              {
                title: 'vertical',
                value: 'vertical',
              },
            ],
          },
        },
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
      title: {
        type: 'i18n',
        'zh-CN': '布局容器',
        'en-US': 'Container',
      },
      screenshot: './screenshots/container.webp',
      schema: {
        componentName: 'ElContainer',
        props: {
          direction: 'vertical',
        },
        children: [
          {
            componentName: 'ElHeader',
            props: {},
            children: 'Header',
          },
          {
            componentName: 'ElMain',
            props: {},
            children: 'Main',
          },
          {
            componentName: 'ElFooter',
            props: {},
            children: 'Footer',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
