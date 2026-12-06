import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (menu); see https://element.eleme.cn/#/zh-CN/component/menu
const meta = {
  componentName: 'ElMenu',
  title: {
    type: 'i18n',
    'zh-CN': '导航菜单',
    'en-US': 'NavMenu',
  },
  description: {
    type: 'i18n',
    'zh-CN': '为网站提供导航功能的菜单。',
    'en-US': 'Menu that provides navigation for your website.',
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
        name: 'mode',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '模式',
            'en-US': 'Menu display mode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '模式',
            'en-US': 'menu display mode',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'horizontal',
                value: 'horizontal',
              },
              {
                title: 'vertical',
                value: 'vertical',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'vertical',
      },
      {
        name: 'collapse',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否水平折叠收起菜单',
            'en-US': 'collapse',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否水平折叠收起菜单（仅在 mode 为 vertical 时可用）',
            'en-US':
              'whether the menu is collapsed (available only in vertical mode)',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'backgroundColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '菜单的背景色',
            'en-US': 'Background color of Menu',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '菜单的背景色（仅支持 hex 格式）',
            'en-US': 'background color of Menu (hex format)',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#ffffff',
      },
      {
        name: 'textColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '菜单的文字颜色',
            'en-US': 'Text color of Menu',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '菜单的文字颜色（仅支持 hex 格式）',
            'en-US': 'text color of Menu (hex format)',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#303133',
      },
      {
        name: 'activeTextColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前激活菜单的文字颜色',
            'en-US': 'activeTextColor',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前激活菜单的文字颜色（仅支持 hex 格式）',
            'en-US': 'text color of currently active menu item (hex format)',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#409EFF',
      },
      {
        name: 'defaultActive',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前激活菜单的 index',
            'en-US': 'defaultActive',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前激活菜单的 index',
            'en-US': 'index of currently active menu',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'defaultOpeneds',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'defaultOpeneds',
            'en-US': 'defaultOpeneds',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前打开的 sub-menu 的 index 的数组',
            'en-US':
              'array that contains indexes of currently active sub-menus',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'StringSetter',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'uniqueOpened',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否只保持一个子菜单的展开',
            'en-US': 'uniqueOpened',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否只保持一个子菜单的展开',
            'en-US': 'whether only one sub-menu can be active',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'menuTrigger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '子菜单打开的触发方式',
            'en-US': 'How sub-menus are triggered',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '子菜单打开的触发方式(只在 mode 为 horizontal 时有效)',
            'en-US':
              "how sub-menus are triggered, only works when mode is 'horizontal'",
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'hover',
                value: 'hover',
              },
              {
                title: 'click',
                value: 'click',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'hover',
      },
      {
        name: 'router',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'router',
            'en-US': 'router',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否使用 vue-router 的模式，启用该模式会在激活导航时以 index 作为 path 进行路由跳转',
            'en-US':
              "whether vue-router mode is activated. If true, index will be used as 'path' to activate the route action",
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'collapseTransition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启折叠动画',
            'en-US': 'collapseTransition',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启折叠动画',
            'en-US': 'whether to enable the collapse transition',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onSelect',
          description: {
            type: 'i18n',
            'zh-CN': '菜单激活回调',
            'en-US': 'callback function when menu is activated',
          },
          template:
            "onSelect(extParams) {\n  // callback function when menu is activated\n  console.log('onSelect', extParams)\n}",
        },
        {
          name: 'onOpen',
          description: {
            type: 'i18n',
            'zh-CN': 'sub-menu 展开的回调',
            'en-US': 'callback function when sub-menu expands',
          },
          template:
            "onOpen(extParams) {\n  // callback function when sub-menu expands\n  console.log('onOpen', extParams)\n}",
        },
        {
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': 'sub-menu 收起的回调',
            'en-US': 'callback function when sub-menu collapses',
          },
          template:
            "onClose(extParams) {\n  // callback function when sub-menu collapses\n  console.log('onClose', extParams)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '导航菜单',
        'en-US': 'NavMenu',
      },
      screenshot: './screenshots/menu.webp',
      schema: {
        componentName: 'ElMenu',
        props: {
          mode: 'horizontal',
        },
        children: [
          {
            componentName: 'ElMenuItem',
            props: {
              index: '1',
            },
            children: '菜单一',
          },
          {
            componentName: 'ElMenuItem',
            props: {
              index: '2',
            },
            children: '菜单二',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
