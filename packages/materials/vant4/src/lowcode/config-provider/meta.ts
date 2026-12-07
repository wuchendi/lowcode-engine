import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (config-provider); see https://vant-ui.github.io/vant/#/zh-CN/config-provider
const meta = {
  componentName: 'VanConfigProvider',
  title: {
    type: 'i18n',
    'zh-CN': '全局配置',
    'en-US': 'ConfigProvider',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于全局配置 Vant 组件，提供深色模式、主题定制等能力。',
    'en-US':
      'Used to configure Vant components globally, providing dark mode, theme customization and other capabilities.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '基础组件',
    'en-US': 'Basic Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/config-provider',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'theme',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '主题风格',
            'en-US': 'Theme mode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '主题风格，设置为 dark 来开启深色模式，全局生效',
            'en-US': 'Theme mode, can be set to dark',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'light',
      },
      {
        name: 'themeVars',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义主题变量',
            'en-US': 'Theme variables',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义主题变量，局部生效',
            'en-US': 'Theme variables',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'themeVarsDark',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '仅在深色模式下生效的主题变量',
            'en-US': 'themeVarsDark',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '仅在深色模式下生效的主题变量，优先级高于 theme-vars',
            'en-US':
              'Theme variables that work in dark mode，will override theme-vars',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'themeVarsLight',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '仅在浅色模式下生效的主题变量',
            'en-US': 'themeVarsLight',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '仅在浅色模式下生效的主题变量，优先级高于 theme-vars',
            'en-US':
              'Theme variables that work in light mode, will override theme-vars',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'themeVarsScope',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认仅影响子组件的样式',
            'en-US': 'themeVarsScope',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认仅影响子组件的样式，设置为 global 整个页面生效',
            'en-US':
              'by default only affects its child components，set to global for the entire page to take effect',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'local',
      },
      {
        name: 'tag',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tag',
            'en-US': 'tag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '根节点对应的 HTML 标签名',
            'en-US': 'HTML Tag of root element',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'div',
      },
      {
        name: 'zIndex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'zIndex',
            'en-US': 'zIndex',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置所有弹窗类组件的 z-index，该属性对全局生效',
            'en-US':
              'Set the z-index of all popup components, this property takes effect globally',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 2000,
      },
      {
        name: 'iconPrefix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '所有图标的类名前缀',
            'en-US': 'Icon className prefix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '所有图标的类名前缀，等同于 Icon 组件的 class-prefix 属性',
            'en-US': 'Icon className prefix',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'van-icon',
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
      isContainer: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '全局配置',
        'en-US': 'ConfigProvider',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'VanConfigProvider',
        children: [
          {
            componentName: 'VanButton',
            props: {
              text: '按钮',
            },
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
