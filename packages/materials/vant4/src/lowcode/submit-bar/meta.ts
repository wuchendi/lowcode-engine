import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (submit-bar); see https://vant-ui.github.io/vant/#/zh-CN/submit-bar
const meta = {
  componentName: 'VanSubmitBar',
  title: {
    type: 'i18n',
    'zh-CN': '提交订单栏',
    'en-US': 'SubmitBar',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于展示订单金额与提交订单。',
    'en-US': 'Used to display the order amount and submit the order.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/submit-bar',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'price',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '金额',
            'en-US': 'Price',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '金额（单位分）',
            'en-US': 'Price',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'decimalLength',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '金额小数点位数',
            'en-US': 'Price decimal length',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '金额小数点位数',
            'en-US': 'Price decimal length',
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
        defaultValue: '2',
      },
      {
        name: 'label',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '金额左侧文案',
            'en-US': 'Price left label',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '金额左侧文案',
            'en-US': 'Price left label',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'suffixLabel',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '金额右侧文案',
            'en-US': 'Price right label',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '金额右侧文案',
            'en-US': 'Price right label',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'textAlign',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '金额文案对齐方向',
            'en-US': 'textAlign',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '金额文案对齐方向，可选值为 left',
            'en-US': 'Price label text align can be set to left',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'right',
      },
      {
        name: 'buttonText',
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
        name: 'buttonType',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '按钮类型',
            'en-US': 'Button type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '按钮类型',
            'en-US': 'Button type',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'danger',
      },
      {
        name: 'buttonColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义按钮颜色',
            'en-US': 'Button color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义按钮颜色',
            'en-US': 'Button color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
      },
      {
        name: 'tip',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '在订单栏上方的提示文案',
            'en-US': 'Tip',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '在订单栏上方的提示文案',
            'en-US': 'Tip',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'tipIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tipIcon',
            'en-US': 'Tip left icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '提示文案左侧的图标名称或图片链接，等同于 Icon 组件的 name 属性',
            'en-US': 'Tip left icon',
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
        name: 'currency',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '货币符号',
            'en-US': 'Currency symbol',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '货币符号',
            'en-US': 'Currency symbol',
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
            'zh-CN': 'loading',
            'en-US': 'loading',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示将按钮显示为加载中状态',
            'en-US': 'Whether to show loading icon',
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
            'zh-CN': '是否开启底部安全区适配',
            'en-US': 'Whether to enable bottom safe area adaptation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'placeholder',
            'en-US': 'placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在标签位置生成一个等高的占位元素',
            'en-US': 'Whether to generate a placeholder element',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'button',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义按钮',
            'en-US': 'Custom button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义按钮',
            'en-US': 'Custom button',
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
        name: 'top',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义订单栏上方内容',
            'en-US': 'Custom top content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义订单栏上方内容',
            'en-US': 'Custom top content',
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
          name: 'onSubmit',
          description: {
            type: 'i18n',
            'zh-CN': '按钮点击事件回调',
            'en-US': 'Triggered when click submit button',
          },
          template:
            "onSubmit(extParams) {\n  // Triggered when click submit button\n  console.log('onSubmit', extParams)\n}",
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
        'zh-CN': '提交订单栏',
        'en-US': 'SubmitBar',
      },
      screenshot: './screenshots/submit-bar.webp',
      schema: {
        componentName: 'VanSubmitBar',
        props: {},
        children: '提交订单栏',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
