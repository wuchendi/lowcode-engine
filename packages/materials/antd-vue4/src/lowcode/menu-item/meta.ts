import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (menu); see https://antdv.com/components/menu-cn
const meta = {
  componentName: 'AMenuItem',
  title: {
    type: 'i18n',
    'zh-CN': '导航菜单 MenuItem',
    'en-US': 'Menu MenuItem',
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
            'en-US': 'Whether menu item is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '菜单图标',
            'en-US': 'icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '菜单图标',
            'en-US': 'The icon of the menu item',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd',
              component: 'AIcon',
              nameProp: 'type',
            },
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
        supportVariable: true,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '收缩时展示的悬浮标题',
            'en-US': 'title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置收缩时展示的悬浮标题',
            'en-US': 'Set display title for collapsed item',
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
      nestingRule: {
        parentWhitelist: ['AMenu', 'ASubMenu', 'AMenuItemGroup'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '导航菜单 MenuItem',
        'en-US': 'Menu MenuItem',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'AMenuItem',
        props: {},
        children: '导航菜单',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
