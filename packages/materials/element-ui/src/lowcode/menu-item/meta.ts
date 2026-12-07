import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (menu); see https://element.eleme.cn/#/zh-CN/component/menu
const meta = {
  componentName: 'ElMenuItem',
  title: {
    type: 'i18n',
    'zh-CN': '导航菜单 MenuItem',
    'en-US': 'NavMenu MenuItem',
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
        name: 'index',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '唯一标志',
            'en-US': 'Unique identification',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '唯一标志',
            'en-US': 'unique identification',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'route',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'route',
            'en-US': 'Vue Router object',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Vue Router 路径对象',
            'en-US': 'Vue Router object',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'Whether disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'whether disabled',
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
        parentWhitelist: ['ElMenu', 'ElSubmenu', 'ElMenuItemGroup'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '导航菜单 MenuItem',
        'en-US': 'NavMenu MenuItem',
      },
      screenshot: './screenshots/menu-item.webp',
      schema: {
        componentName: 'ElMenuItem',
        props: {},
        children: '导航菜单',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
