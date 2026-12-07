import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (menu); see https://element-plus.org/zh-CN/component/menu.html
const meta = {
  componentName: 'ElMenuItem',
  title: {
    type: 'i18n',
    'zh-CN': '菜单 MenuItem',
    'en-US': 'Menu MenuItem',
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
            'en-US': 'route',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Vue Route 路由位置参数',
            'en-US': 'Vue Router Route Location Parameters',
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
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义标题内容',
            'en-US': 'Customize title content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义标题内容',
            'en-US': 'customize title content',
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
            'zh-CN': '点击菜单项时回调函数, 参数为菜单项实例',
            'en-US':
              'callback function when menu-item is clicked, the param is menu-item instance',
          },
          template:
            "onClick(...args, extParams) {\n  // callback function when menu-item is clicked, the param is menu-item instance\n  console.log('onClick', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
      nestingRule: {
        parentWhitelist: ['ElMenu', 'ElSubMenu', 'ElMenuItemGroup'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '菜单 MenuItem',
        'en-US': 'Menu MenuItem',
      },
      screenshot: './screenshots/menu-item.webp',
      schema: {
        componentName: 'ElMenuItem',
        props: {
          index: '',
        },
        children: '菜单',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
