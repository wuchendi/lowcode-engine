import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (tabbar); see https://vant-ui.github.io/vant/#/zh-CN/tabbar
const meta = {
  componentName: 'VanTabbar',
  title: {
    type: 'i18n',
    'zh-CN': '标签栏',
    'en-US': 'Tabbar',
  },
  description: {
    type: 'i18n',
    'zh-CN': '底部导航栏，用于在不同页面之间进行切换。',
    'en-US': 'Used to switch between different pages.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/tabbar',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前选中标签的名称或索引值',
            'en-US': 'Identifier of current tab',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前选中标签的名称或索引值',
            'en-US': 'Identifier of current tab',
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
        name: 'fixed',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否固定在底部',
            'en-US': 'Whether to fixed bottom',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否固定在底部',
            'en-US': 'Whether to fixed bottom',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'border',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示外边框',
            'en-US': 'Whether to show border',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示外边框',
            'en-US': 'Whether to show border',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'zIndex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '元素 z-index',
            'en-US': 'Z-index',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '元素 z-index',
            'en-US': 'Z-index',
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
        defaultValue: '1',
      },
      {
        name: 'activeColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选中标签的颜色',
            'en-US': 'activeColor',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选中标签的颜色',
            'en-US': 'Color of active tab item',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#1989fa',
      },
      {
        name: 'inactiveColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '未选中标签的颜色',
            'en-US': 'inactiveColor',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '未选中标签的颜色',
            'en-US': 'Color of inactive tab item',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#7d7e80',
      },
      {
        name: 'route',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启路由模式',
            'en-US': 'route',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启路由模式',
            'en-US': 'Whether to enable route mode',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '固定在底部时',
            'en-US': 'placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '固定在底部时，是否在标签位置生成一个等高的占位元素',
            'en-US': 'Whether to generate a placeholder element when fixed',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'safeAreaInsetBottom',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启底部安全区适配',
            'en-US': 'safeAreaInsetBottom',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启底部安全区适配，设置 fixed 时默认开启',
            'en-US': 'Whether to enable bottom safe area adaptation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'beforeChange',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '切换标签前的回调函数',
            'en-US': 'beforeChange',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '切换标签前的回调函数，返回 false 可阻止切换，支持返回 Promise',
            'en-US':
              'Callback function before changing tab, return false to prevent change, support return Promise',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'FunctionSetter',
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
            'zh-CN': '切换标签时触发',
            'en-US': 'Emitted when changing active tab',
          },
          template:
            "onChange(extParams) {\n  // Emitted when changing active tab\n  console.log('onChange', extParams)\n}",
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
        'zh-CN': '标签栏',
        'en-US': 'Tabbar',
      },
      screenshot: './screenshots/tabbar.webp',
      schema: {
        componentName: 'VanTabbar',
        children: [
          {
            componentName: 'VanTabbarItem',
            props: {
              icon: 'home-o',
            },
            children: '首页',
          },
          {
            componentName: 'VanTabbarItem',
            props: {
              icon: 'user-o',
            },
            children: '我的',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
