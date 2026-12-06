import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (sidebar); see https://vant-ui.github.io/vant/v2/#/zh-CN/sidebar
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
  docUrl: 'https://vant-ui.github.io/vant/v2/#/zh-CN/sidebar',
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
            'zh-CN': '点击后跳转的目标路由对象，同 vue-router 的 to 属性',
            'en-US': 'Target route of the link, same as to of vue-router',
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
      {
        name: 'titlev',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义标题',
            'en-US': 'Custom item title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义标题',
            'en-US': 'Custom item title',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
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
      screenshot: './screenshots/fallback.svg',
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
