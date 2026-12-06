import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (action-bar); see https://vant-ui.github.io/vant/#/zh-CN/action-bar
const meta = {
  componentName: 'VanActionBarButton',
  title: {
    type: 'i18n',
    'zh-CN': '动作栏 ActionBarButton',
    'en-US': 'ActionBar ActionBarButton',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/action-bar',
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
            'zh-CN':
              '按钮类型，可选值为 default primary success warning danger',
            'en-US':
              'Button type, Can be set to default primary success warning danger',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'default',
                value: 'default',
              },
              {
                title: 'primary',
                value: 'primary',
              },
              {
                title: 'success',
                value: 'success',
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
            'zh-CN': '按钮颜色，支持传入 linear-gradient 渐变色',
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
            'zh-CN': '左侧图标名称或图片链接，等同于 Icon 组件的 name 属性',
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
            'en-US': 'loading',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示为加载状态',
            'en-US': 'Whether to show loading status',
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
        parentWhitelist: ['VanActionBar'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '动作栏 ActionBarButton',
        'en-US': 'ActionBar ActionBarButton',
      },
      screenshot: './screenshots/action-bar-button.webp',
      schema: {
        componentName: 'VanActionBarButton',
        props: {
          text: '动作栏',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
