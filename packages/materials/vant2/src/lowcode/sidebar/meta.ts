import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (sidebar); see https://vant-ui.github.io/vant/v2/#/zh-CN/sidebar
const meta = {
  componentName: 'VanSidebar',
  title: {
    type: 'i18n',
    'zh-CN': '侧边导航',
    'en-US': 'Sidebar',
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
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前导航项的索引',
            'en-US': 'Index of chosen item',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前导航项的索引',
            'en-US': 'Index of chosen item',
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
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '切换导航项时触发',
            'en-US': 'Emitted when chosen item changed',
          },
          template:
            "onChange(extParams) {\n  // Emitted when chosen item changed\n  console.log('onChange', extParams)\n}",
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
        'zh-CN': '侧边导航',
        'en-US': 'Sidebar',
      },
      screenshot: './screenshots/sidebar.webp',
      schema: {
        componentName: 'VanSidebar',
        children: [
          {
            componentName: 'VanSidebarItem',
            props: {
              title: '标签一',
            },
          },
          {
            componentName: 'VanSidebarItem',
            props: {
              title: '标签二',
            },
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
