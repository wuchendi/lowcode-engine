import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (dropdown); see https://element.eleme.cn/#/zh-CN/component/dropdown
const meta = {
  componentName: 'ElDropdownMenu',
  title: {
    type: 'i18n',
    'zh-CN': '下拉菜单列表',
    'en-US': 'DropdownMenu',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '导航组件',
    'en-US': 'Navigation',
  },
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/dropdown',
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
      nestingRule: {
        parentWhitelist: ['Slot'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '下拉菜单列表',
        'en-US': 'DropdownMenu',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'ElDropdownMenu',
        children: [
          {
            componentName: 'ElDropdownItem',
            props: {},
            children: '菜单一',
          },
          {
            componentName: 'ElDropdownItem',
            props: {},
            children: '菜单二',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
