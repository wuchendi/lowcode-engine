import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (menu); see https://antdv.com/components/menu-cn
const meta = {
  componentName: 'AMenuDivider',
  title: {
    type: 'i18n',
    'zh-CN': '导航菜单 MenuDivider',
    'en-US': 'Menu MenuDivider',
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
  docUrl: 'https://antdv.com/components/menu-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'dashed',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否虚线',
            'en-US': 'Whether line is dashed',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否虚线',
            'en-US': 'Whether line is dashed',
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
      events: [],
      loop: true,
      condition: true,
    },
    component: {
      nestingRule: {
        parentWhitelist: ['AMenu', 'ASubMenu', 'AMenuItemGroup'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '导航菜单 MenuDivider',
        'en-US': 'Menu MenuDivider',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'AMenuDivider',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
