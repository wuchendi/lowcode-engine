import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (button); see https://vant-ui.github.io/vant/v2/#/zh-CN/button
const meta = {
  componentName: 'VanButton',
  title: {
    type: 'i18n',
    'zh-CN': '按钮',
    'en-US': 'Button',
  },
  description: {
    type: 'i18n',
    'zh-CN': '按钮用于触发一个操作，如提交表单。',
    'en-US': 'Button',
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
  docUrl: 'https://vant-ui.github.io/vant/v2/#/zh-CN/button',
  devMode: 'proCode',
  configure: {
    props: [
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
            'zh-CN': '类型，可选值为 primary info warning danger',
            'en-US': 'Can be set to primary info warning danger',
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
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '尺寸',
            'en-US': 'size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '尺寸，可选值为 large small mini',
            'en-US': 'Can be set to large small mini',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'large',
                value: 'large',
              },
              {
                title: 'small',
                value: 'small',
              },
              {
                title: 'mini',
                value: 'mini',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'normal',
      },
      {
        name: 'text',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '按钮文字',
            'en-US': 'Text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '按钮文字',
            'en-US': 'Text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'color',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '按钮颜色',
            'en-US': 'Color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '按钮颜色，支持传入 linear-gradient 渐变色',
            'en-US': 'Color, support linear-gradient',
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
        setter: {
          componentName: 'CIconSetter',
          props: {
            library: 'vant',
          },
        },
        supportVariable: true,
      },
      {
        name: 'iconPrefix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标类名前缀',
            'en-US': 'Icon className prefix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标类名前缀，同 Icon 组件的 class-prefix 属性',
            'en-US': 'Icon className prefix',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'van-icon',
      },
      {
        name: 'iconPosition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标展示位置',
            'en-US': 'Icon position',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标展示位置，可选值为 right',
            'en-US': 'Icon position, can be set to right',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'left',
      },
      {
        name: 'tag',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '按钮根节点的 HTML 标签',
            'en-US': 'HTML Tag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '按钮根节点的 HTML 标签',
            'en-US': 'HTML Tag',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'button',
      },
      {
        name: 'nativeType',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'nativeType',
            'en-US': 'Native Type Attribute',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生 button 标签的 type 属性',
            'en-US': 'Native Type Attribute',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'block',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为块级元素',
            'en-US': 'block',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为块级元素',
            'en-US': 'Whether to set display block',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'plain',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为朴素按钮',
            'en-US': 'plain',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为朴素按钮',
            'en-US': 'Whether to be plain button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'square',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为方形按钮',
            'en-US': 'square',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为方形按钮',
            'en-US': 'Whether to be square button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'round',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为圆形按钮',
            'en-US': 'round',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为圆形按钮',
            'en-US': 'Whether to be round button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
        name: 'hairline',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否使用 0.5px 边框',
            'en-US': 'hairline',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否使用 0.5px 边框',
            'en-US': 'hairline',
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
        name: 'loadingText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '加载状态提示文字',
            'en-US': 'Loading text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '加载状态提示文字',
            'en-US': 'Loading text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'loadingType',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '加载图标类型',
            'en-US': 'Loading type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '加载图标类型，可选值为 spinner',
            'en-US': 'Loading type, can be set to spinner',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'circular',
      },
      {
        name: 'loadingSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '加载图标大小',
            'en-US': 'Loading icon size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '加载图标大小',
            'en-US': 'Loading icon size',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: '20px',
      },
      {
        name: 'url',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '点击后跳转的链接地址',
            'en-US': 'Link URL',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '点击后跳转的链接地址',
            'en-US': 'Link URL',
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
            'en-US': 'Target route of the link, same as using vue-router',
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
        name: 'iconv',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义图标',
            'en-US': 'Custom icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义图标',
            'en-US': 'Custom icon',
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
      {
        name: 'loadingv',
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
            'zh-CN': '点击按钮，且按钮状态不为加载或禁用时触发',
            'en-US':
              'Emitted when button is clicked and not disabled or loading',
          },
          template:
            "onClick(extParams) {\n  // Emitted when button is clicked and not disabled or loading\n  console.log('onClick', extParams)\n}",
        },
        {
          name: 'onTouchstart',
          description: {
            type: 'i18n',
            'zh-CN': '开始触摸按钮时触发',
            'en-US': 'Emitted when button is touched',
          },
          template:
            "onTouchstart(extParams) {\n  // Emitted when button is touched\n  console.log('onTouchstart', extParams)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '按钮',
        'en-US': 'Button',
      },
      screenshot: './screenshots/button.webp',
      schema: {
        componentName: 'VanButton',
        props: {
          text: '按钮',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
