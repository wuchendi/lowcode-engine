import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (menu); see https://1x.antdv.com/components/menu-cn/
const meta = {
  componentName: 'AMenuDivider',
  title: {
    type: 'i18n',
    'zh-CN': '导航菜单 Divider',
    'en-US': 'Menu Divider',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '导航',
    'en-US': 'Navigation',
  },
  docUrl: 'https://1x.antdv.com/components/menu-cn/',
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
      nestingRule: {
        parentWhitelist: ['AMenu', 'AMenuSubMenu', 'AMenuItemGroup'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '导航菜单 Divider',
        'en-US': 'Menu Divider',
      },
      screenshot: './screenshots/menu-divider.webp',
      schema: {
        componentName: 'AMenuDivider',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
