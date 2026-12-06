import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (menu); see https://1x.antdv.com/components/menu-cn/
const meta = {
  componentName: 'AMenuSubMenu',
  title: {
    type: 'i18n',
    'zh-CN': '导航菜单 SubMenu',
    'en-US': 'Menu SubMenu',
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
        name: 'popupClassName',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '子菜单样式',
            'en-US': 'Sub-menu class name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '子菜单样式',
            'en-US': 'Sub-menu class name',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'whether sub menu is disabled or not',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '子菜单项值',
            'en-US': 'title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '子菜单项值',
            'en-US': 'title of the sub menu',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onTitleClick',
          description: {
            type: 'i18n',
            'zh-CN': '点击子菜单标题',
            'en-US': 'callback executed when the sub menu title is clicked',
          },
          template:
            "onTitleClick(extParams) {\n  // callback executed when the sub menu title is clicked\n  console.log('onTitleClick', extParams)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
      noPlaceholder: true,
      nestingRule: {
        parentWhitelist: ['AMenu', 'AMenuItemGroup'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '导航菜单 SubMenu',
        'en-US': 'Menu SubMenu',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'AMenuSubMenu',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
