import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (menu); see https://element-plus.org/zh-CN/component/menu.html
const meta = {
  componentName: 'ElMenuItemGroup',
  title: {
    type: 'i18n',
    'zh-CN': '菜单 MenuItemGroup',
    'en-US': 'Menu MenuItemGroup',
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
  docUrl: 'https://element-plus.org/zh-CN/component/menu.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '组标题',
            'en-US': 'Group title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '组标题',
            'en-US': 'group title',
          },
        },
        setter: 'StringSetter',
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
      nestingRule: {
        parentWhitelist: ['ElMenu', 'ElSubMenu'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '菜单 MenuItemGroup',
        'en-US': 'Menu MenuItemGroup',
      },
      screenshot: './screenshots/menu-item-group.webp',
      schema: {
        componentName: 'ElMenuItemGroup',
        props: {},
        children: '菜单',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
