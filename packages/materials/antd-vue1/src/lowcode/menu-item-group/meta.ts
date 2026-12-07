import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (menu); see https://1x.antdv.com/components/menu-cn/
const meta = {
  componentName: 'AMenuItemGroup',
  title: {
    type: 'i18n',
    'zh-CN': '导航菜单 ItemGroup',
    'en-US': 'Menu ItemGroup',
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
    props: [
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '分组标题',
            'en-US': 'title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '分组标题',
            'en-US': 'set display title for collapsed item',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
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
      noPlaceholder: true,
      nestingRule: {
        parentWhitelist: ['AMenu', 'AMenuSubMenu'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '导航菜单 ItemGroup',
        'en-US': 'Menu ItemGroup',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'AMenuItemGroup',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
