import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (button); see https://element.eleme.cn/#/zh-CN/component/button
const meta = {
  componentName: 'ElButtonGroup',
  title: {
    type: 'i18n',
    'zh-CN': '按钮组',
    'en-US': 'ButtonGroup',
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/button',
  devMode: 'proCode',
  configure: {
    props: [],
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
        'zh-CN': '按钮组',
        'en-US': 'ButtonGroup',
      },
      screenshot: './screenshots/button-group.webp',
      schema: {
        componentName: 'ElButtonGroup',
        children: [
          {
            componentName: 'ElButton',
            props: {
              type: 'primary',
            },
            children: '上一页',
          },
          {
            componentName: 'ElButton',
            props: {
              type: 'primary',
            },
            children: '下一页',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
