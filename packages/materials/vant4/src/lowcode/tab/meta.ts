import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (tab); see https://vant-ui.github.io/vant/#/zh-CN/tab
const meta = {
  componentName: 'VanTab',
  title: {
    type: 'i18n',
    'zh-CN': '标签页 Tab',
    'en-US': 'Tab Tab',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/tab',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标题',
            'en-US': 'Title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题',
            'en-US': 'Title',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用标签',
            'en-US': 'Whether to disable tab',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用标签',
            'en-US': 'Whether to disable tab',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'dot',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在标题右上角显示小红点',
            'en-US': 'dot',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在标题右上角显示小红点',
            'en-US': 'Whether to show red dot on the title',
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
            'en-US': 'badge',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标右上角徽标的内容（dot 为 fasle 时生效）',
            'en-US':
              'Content of the badge on the title (Effective when dot is false)',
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
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标签名称',
            'en-US': 'Identifier',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标签名称，作为匹配的标识符',
            'en-US': 'Identifier',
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
      {
        name: 'titleStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义标题样式',
            'en-US': 'Custom title style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义标题样式',
            'en-US': 'Custom title style',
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
        name: 'titleClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义标题类名',
            'en-US': 'Custom title class name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义标题类名',
            'en-US': 'Custom title class name',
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
        name: 'showZeroBadge',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'showZeroBadge',
            'en-US': 'showZeroBadge',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当 badge 为数字 0 时，是否展示徽标',
            'en-US': 'Whether to show badge when the value is zero',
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
      events: [],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
      nestingRule: {
        parentWhitelist: ['VanTabs'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '标签页 Tab',
        'en-US': 'Tab Tab',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'VanTab',
        props: {
          title: '标签',
        },
        children: [
          {
            componentName: 'div',
            props: {},
            children: '内容',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
