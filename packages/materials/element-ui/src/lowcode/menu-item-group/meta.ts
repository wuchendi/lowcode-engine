import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (menu); see https://element.eleme.cn/#/zh-CN/component/menu
const meta = {
  componentName: 'ElMenuItemGroup',
  title: {
    type: 'i18n',
    'zh-CN': '导航菜单 MenuItemGroup',
    'en-US': 'NavMenu MenuItemGroup',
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/menu',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '分组标题',
            'en-US': 'Group title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '分组标题',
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
        parentWhitelist: ['ElMenu', 'ElSubmenu'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '导航菜单 MenuItemGroup',
        'en-US': 'NavMenu MenuItemGroup',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'ElMenuItemGroup',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
