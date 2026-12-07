import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (sidebar); see https://vant-ui.github.io/vant/#/zh-CN/sidebar
const meta = {
  componentName: 'VanSidebarItem',
  title: {
    type: 'i18n',
    'zh-CN': '侧边导航 SidebarItem',
    'en-US': 'Sidebar SidebarItem',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '导航组件',
    'en-US': 'Navigation Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/sidebar',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '内容',
            'en-US': 'Content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '内容',
            'en-US': 'Content',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'dot',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示右上角小红点',
            'en-US': 'dot',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示右上角小红点',
            'en-US': 'Whether to show red dot',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'badge',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标右上角徽标的内容',
            'en-US': 'Content of the badge',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标右上角徽标的内容',
            'en-US': 'Content of the badge',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'badgeProps',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义徽标的属性',
            'en-US': 'Props of Badge',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '自定义徽标的属性，传入的对象会被透传给 Badge 组件的 props',
            'en-US': 'Props of Badge, see Badge - props',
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
            'zh-CN': '是否禁用该项',
            'en-US': 'Whether to be disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用该项',
            'en-US': 'Whether to be disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'url',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '点击后跳转的链接地址',
            'en-US': 'Link',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '点击后跳转的链接地址',
            'en-US': 'Link',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'to',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '点击后跳转的目标路由对象',
            'en-US': 'to',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '点击后跳转的目标路由对象，等同于 Vue Router 的 to 属性',
            'en-US':
              'The target route should navigate to when clicked on, same as the to prop of Vue Router',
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
        name: 'replace',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在跳转时替换当前页面历史',
            'en-US': 'If true',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在跳转时替换当前页面历史',
            'en-US': 'If true, the navigation will not leave a history record',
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
      events: [
        {
          name: 'onClick',
          description: {
            type: 'i18n',
            'zh-CN': '点击时触发',
            'en-US': 'Emitted when an item is clicked',
          },
          template:
            "onClick(extParams) {\n  // Emitted when an item is clicked\n  console.log('onClick', extParams)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      nestingRule: {
        parentWhitelist: ['VanSidebar'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '侧边导航 SidebarItem',
        'en-US': 'Sidebar SidebarItem',
      },
      screenshot: './screenshots/sidebar-item.webp',
      schema: {
        componentName: 'VanSidebarItem',
        props: {
          title: '侧边导航',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
