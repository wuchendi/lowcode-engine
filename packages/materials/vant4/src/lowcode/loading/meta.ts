import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (loading); see https://vant-ui.github.io/vant/#/zh-CN/loading
const meta = {
  componentName: 'VanLoading',
  title: {
    type: 'i18n',
    'zh-CN': '加载',
    'en-US': 'Loading',
  },
  description: {
    type: 'i18n',
    'zh-CN': '加载图标，用于表示加载中的过渡状态。',
    'en-US': 'Used to indicate the transition state during loading.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '反馈组件',
    'en-US': 'Action Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/loading',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'color',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '颜色',
            'en-US': 'Loading color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '颜色',
            'en-US': 'Loading color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#c9c9c9',
      },
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '类型',
            'en-US': 'type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '类型，可选值为 spinner',
            'en-US': 'Can be set to spinner',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'circular',
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '加载图标大小',
            'en-US': 'Icon size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '加载图标大小，默认单位为 px',
            'en-US': 'Icon size',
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
        defaultValue: '30px',
      },
      {
        name: 'textSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文字大小',
            'en-US': 'Text font size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文字大小，默认单位为 px',
            'en-US': 'Text font size',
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
        defaultValue: '14px',
      },
      {
        name: 'textColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文字颜色',
            'en-US': 'Text color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文字颜色',
            'en-US': 'Text color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#c9c9c9',
      },
      {
        name: 'vertical',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否垂直排列图标和文字内容',
            'en-US': 'vertical',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否垂直排列图标和文字内容',
            'en-US': 'Whether to arrange icons and text content vertically',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义加载图标',
            'en-US': 'Custom loading icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义加载图标',
            'en-US': 'Custom loading icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'vant',
              component: 'VanIcon',
              nameProp: 'name',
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
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '加载',
        'en-US': 'Loading',
      },
      screenshot: './screenshots/loading.webp',
      schema: {
        componentName: 'VanLoading',
        props: {},
        children: '加载',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
