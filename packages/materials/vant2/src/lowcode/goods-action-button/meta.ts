import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (goods-action); see https://vant-ui.github.io/vant/v2/#/zh-CN/goods-action
const meta = {
  componentName: 'VanGoodsActionButton',
  title: {
    type: 'i18n',
    'zh-CN': '商品导航 GoodsActionButton',
    'en-US': 'GoodsAction GoodsActionButton',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '业务组件',
    'en-US': 'Business Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/v2/#/zh-CN/goods-action',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'text',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '按钮文字',
            'en-US': 'Button text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '按钮文字',
            'en-US': 'Button text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '按钮类型',
            'en-US': 'Button type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '按钮类型，可选值为 primary info warning danger',
            'en-US': 'Button type, Can be set to primary info warning danger',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'primary',
                value: 'primary',
              },
              {
                title: 'info',
                value: 'info',
              },
              {
                title: 'warning',
                value: 'warning',
              },
              {
                title: 'danger',
                value: 'danger',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'default',
      },
      {
        name: 'color',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '按钮颜色',
            'en-US': 'Button color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '按钮颜色，支持传入linear-gradient渐变色',
            'en-US': 'Button color, support linear-gradient',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '左侧图标名称或图片链接',
            'en-US': 'Left Icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '左侧图标名称或图片链接',
            'en-US': 'Left Icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'vant',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用按钮',
            'en-US': 'Whether to disable button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用按钮',
            'en-US': 'Whether to disable button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示为加载状态',
            'en-US': 'Whether show loading status',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示为加载状态',
            'en-US': 'Whether show loading status',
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
            'en-US': 'Triggered on click',
          },
          template:
            "onClick(event, extParams) {\n  console.log('onClick', event)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      nestingRule: {
        parentWhitelist: ['VanGoodsAction'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '商品导航 GoodsActionButton',
        'en-US': 'GoodsAction GoodsActionButton',
      },
      screenshot: './screenshots/goods-action-button.webp',
      schema: {
        componentName: 'VanGoodsActionButton',
        props: {
          text: '商品导航',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
