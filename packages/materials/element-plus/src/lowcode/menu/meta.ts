import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (menu); see https://element-plus.org/zh-CN/component/menu.html
const meta = {
  componentName: 'ElMenu',
  title: {
    type: 'i18n',
    'zh-CN': '菜单',
    'en-US': 'Menu',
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
  docUrl: 'https://element-plus.org/zh-CN/component/menu.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'mode',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '菜单展示模式',
            'en-US': 'Menu display mode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '菜单展示模式',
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
        name: 'ellipsis',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否省略多余的子项',
            'en-US': 'ellipsis',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否省略多余的子项（仅在横向模式生效）',
            'en-US':
              'whether the menu is ellipsis (available only in horizontal mode)',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'ellipsisIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'ellipsisIcon',
            'en-US': 'Custom ellipsis icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'custom ellipsis icon (available only in horizontal mode and ellipsis is true)',
            'en-US':
              'custom ellipsis icon (available only in horizontal mode and ellipsis is true)',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'popperOffset',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popperOffset',
            'en-US': 'Offset of the popper',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'offset of the popper (effective for all submenus)',
            'en-US': 'offset of the popper (effective for all submenus)',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 6,
      },
      {
        name: 'defaultActive',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'defaultActive',
            'en-US': 'defaultActive',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '页面加载时默认激活菜单的 index',
            'en-US': 'index of active menu on page load',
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
            'zh-CN': '默认打开的 sub-menu 的 index 的数组',
            'en-US':
              'array that contains indexes of currently active sub-menus',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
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
            'zh-CN': '子菜单打开的触发方式，只在 mode 为 horizontal 时有效。',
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
              '是否启用 vue-router 模式。启用该模式会在激活导航时以 index 作为 path 进行路由跳转使用 default-active 来设置加载时的激活项。',
            'en-US':
              "whether vue-router mode is activated. If true, index will be used as 'path' to activate the route action. Use with default-active to set the active item on load.",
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
      {
        name: 'popperEffect',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popperEffect',
            'en-US': 'Tooltip theme',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'Tooltip theme, built-in theme: dark / light when menu is collapsed',
            'en-US':
              'Tooltip theme, built-in theme: dark / light when menu is collapsed',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'dark',
                value: 'dark',
              },
              {
                title: 'light',
                value: 'light',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'dark',
      },
      {
        name: 'closeOnClickOutside',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'closeOnClickOutside',
            'en-US': 'closeOnClickOutside',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'optional, whether menu is collapsed when clicking outside',
            'en-US':
              'optional, whether menu is collapsed when clicking outside',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'popperClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popperClass',
            'en-US': 'popperClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              "custom class name for all popup menus and titles' tooltips",
            'en-US':
              "custom class name for all popup menus and titles' tooltips",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'popperStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popperStyle',
            'en-US': 'popperStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': "custom style for all popup menus and titles' tooltips",
            'en-US': "custom style for all popup menus and titles' tooltips",
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'showTimeout',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'showTimeout',
            'en-US': 'showTimeout',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'control timeout for all menus before showing',
            'en-US': 'control timeout for all menus before showing',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 300,
      },
      {
        name: 'hideTimeout',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'hideTimeout',
            'en-US': 'hideTimeout',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'control timeout for all menus before hiding',
            'en-US': 'control timeout for all menus before hiding',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 300,
      },
      {
        name: 'persistent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'persistent',
            'en-US': 'persistent',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'when menu inactive and persistent is false , dropdown menu will be destroyed',
            'en-US':
              'when menu inactive and persistent is false , dropdown menu will be destroyed',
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
            "onSelect(...args, extParams) {\n  // callback function when menu is activated\n  console.log('onSelect', ...args)\n}",
        },
        {
          name: 'onOpen',
          description: {
            type: 'i18n',
            'zh-CN': 'sub-menu 展开的回调',
            'en-US': 'callback function when sub-menu expands',
          },
          template:
            "onOpen(...args, extParams) {\n  // callback function when sub-menu expands\n  console.log('onOpen', ...args)\n}",
        },
        {
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': 'sub-menu 收起的回调',
            'en-US': 'callback function when sub-menu collapses',
          },
          template:
            "onClose(...args, extParams) {\n  // callback function when sub-menu collapses\n  console.log('onClose', ...args)\n}",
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
        'zh-CN': '菜单',
        'en-US': 'Menu',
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
