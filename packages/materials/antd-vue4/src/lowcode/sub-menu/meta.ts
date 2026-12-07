import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (menu); see https://antdv.com/components/menu-cn
const meta = {
  componentName: 'ASubMenu',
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
            'en-US': 'whether sub menu is disabled or not',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'expandIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'expandIcon',
            'en-US': 'Customized expandIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 Menu 展开收起图标',
            'en-US': 'Customized expandIcon',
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
        name: 'popupOffset',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '子菜单偏移量',
            'en-US': 'Sub-menu offset',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '子菜单偏移量，mode="inline" 时无效',
            'en-US': 'Sub-menu offset, not working when mode="inline"',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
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
        componentName: 'ASubMenu',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
