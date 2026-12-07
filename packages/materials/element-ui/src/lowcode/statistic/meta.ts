import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (statistic); see https://element.eleme.cn/#/zh-CN/component/statistic
const meta = {
  componentName: 'ElStatistic',
  title: {
    type: 'i18n',
    'zh-CN': '统计数值',
    'en-US': 'Statistic',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于突出某个或某组数字时，如显示数值，如金额，排名等。',
    'en-US':
      'Used to highlight a certain number or group of numbers, such as showing a numerical value, such as a dollar amount, ranking, etc.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data',
  },
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/statistic',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数值内容',
            'en-US': 'Numerical content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '数值内容',
            'en-US': 'Numerical content',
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
        name: 'decimalSeparator',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '小数点',
            'en-US': 'The decimal point',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置小数点',
            'en-US': 'Setting the decimal point',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: '.',
      },
      {
        name: 'formatter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义数值展示',
            'en-US': 'Custom numerical presentation',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义数值展示',
            'en-US': 'Custom numerical presentation',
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
        name: 'groupSeparator',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '千分位标识符',
            'en-US': 'The thousandth identifier',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置千分位标识符',
            'en-US': 'Sets the thousandth identifier',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'precision',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数值精度',
            'en-US': 'Numerical precision',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '数值精度',
            'en-US': 'numerical precision',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'prefix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数值的前缀',
            'en-US': 'prefix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置数值的前缀',
            'en-US': 'Sets the prefix of a number',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'suffix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数值的后缀',
            'en-US': 'suffix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置数值的后缀',
            'en-US': 'Sets the suffix of a number',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数值的标题',
            'en-US': 'Numeric titles',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '数值的标题',
            'en-US': 'Numeric titles',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'valueStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数值的样式',
            'en-US': 'Styles numeric values',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置数值的样式',
            'en-US': 'Styles numeric values',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'rate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '倍率',
            'en-US': 'The ratio',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置倍率',
            'en-US': 'Set the ratio',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 1000,
      },
      {
        name: 'timeIndices',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启倒计时功能',
            'en-US': 'timeIndices',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启倒计时功能',
            'en-US': 'Whether to enable the countdown function',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'format',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '格式化倒计时展示',
            'en-US': 'format',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '格式化倒计时展示',
            'en-US': 'Formatting the countdown display',
          },
        },
        setter: 'StringSetter',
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
            'zh-CN': '在倒计时的功能中开启',
            'en-US': "Enable in the 'countdown' function",
          },
          template:
            "onChange(extParams) {\n  // Enable in the 'countdown' function\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onFinish',
          description: {
            type: 'i18n',
            'zh-CN': '在倒计时 完成后启动',
            'en-US': "Launched after the 'countdown' is complete",
          },
          template:
            "onFinish(extParams) {\n  // Launched after the 'countdown' is complete\n  console.log('onFinish', extParams)\n}",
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
        'zh-CN': '统计数值',
        'en-US': 'Statistic',
      },
      screenshot: './screenshots/statistic.webp',
      schema: {
        componentName: 'ElStatistic',
        props: {
          title: '用户数',
          value: 1128,
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
