import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (rate); see https://element-plus.org/zh-CN/component/rate.html
const meta = {
  componentName: 'ElRate',
  title: {
    type: 'i18n',
    'zh-CN': '评分',
    'en-US': 'Rate',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于评分',
    'en-US': 'Used for rating',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '表单组件',
    'en-US': 'Form',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/rate.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选中项绑定值',
            'en-US': 'Binding value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选中项绑定值',
            'en-US': 'binding value',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'max',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '最大分值',
            'en-US': 'Max rating score',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '最大分值',
            'en-US': 'max rating score',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 5,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '尺寸',
            'en-US': 'Size of Rate',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '尺寸',
            'en-US': 'size of Rate',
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
                title: 'default',
                value: 'default',
              },
              {
                title: 'small',
                value: 'small',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为只读',
            'en-US': 'Whether Rate is read-only',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为只读',
            'en-US': 'whether Rate is read-only',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'allowHalf',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否允许半选',
            'en-US': 'allowHalf',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否允许半选',
            'en-US': 'whether picking half start is allowed',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'lowThreshold',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '低分和中等分数的界限值',
            'en-US': 'lowThreshold',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '低分和中等分数的界限值，值本身被划分在低分中',
            'en-US':
              'threshold value between low and medium level. The value itself will be included in low level',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 2,
      },
      {
        name: 'highThreshold',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '高分和中等分数的界限值',
            'en-US': 'highThreshold',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '高分和中等分数的界限值，值本身被划分在高分中',
            'en-US':
              'threshold value between medium and high level. The value itself will be included in high level',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 4,
      },
      {
        name: 'colors',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'icon 的颜色',
            'en-US': 'Colors for icons',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'icon 的颜色。若传入数组，共有 3 个元素，为 3 个分段所对应的颜色；若传入对象，可自定义分段，键名为分段的界限值，键值为对应的颜色',
            'en-US':
              'colors for icons. If array, it should have 3 elements, each of which corresponds with a score level, else if object, the key should be threshold value between two levels, and the value should be corresponding color',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'ColorSetter',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'voidColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '未选中 icon 的颜色',
            'en-US': 'Color of unselected icons',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '未选中 icon 的颜色',
            'en-US': 'color of unselected icons',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#c6d1de',
      },
      {
        name: 'disabledVoidColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'disabledVoidColor',
            'en-US': 'disabledVoidColor',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '只读时未选中 icon 的颜色',
            'en-US': 'color of unselected read-only icons',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#eff2f7',
      },
      {
        name: 'icons',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标组件若传入数组',
            'en-US': 'Icon components',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '图标组件若传入数组，则需要传入 3 个元素，分别为 3 个部分所对应的类名；若传入对象，则可自定义分段，键名为分段的界限值，键值为对应的类名',
            'en-US':
              'icon components. If array, it should have 3 elements, each of which corresponds with a score level, else if object, the key should be threshold value between two levels, and the value should be corresponding icon component',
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
        name: 'voidIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '未被选中的图标组件',
            'en-US': 'Component of unselected icons',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '未被选中的图标组件',
            'en-US': 'component of unselected icons',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'disabledVoidIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁用状态的未选择图标',
            'en-US': 'disabledVoidIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁用状态的未选择图标',
            'en-US': 'component of unselected read-only icons',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'showText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示辅助文字',
            'en-US': 'Whether to display texts',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否显示辅助文字，若为真，则会从 texts 数组中选取当前分数对应的文字内容',
            'en-US': 'whether to display texts',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'showScore',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示当前分数',
            'en-US': 'showScore',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示当前分数， show-score 和 show-text 不能同时为真',
            'en-US':
              'whether to display current score. show-score and show-text cannot be true at the same time',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'textColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '辅助文字的颜色',
            'en-US': 'Color of texts',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '辅助文字的颜色',
            'en-US': 'color of texts',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
      },
      {
        name: 'texts',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '辅助文字数组',
            'en-US': 'Text array',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '辅助文字数组',
            'en-US': 'text array',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'StringSetter',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'scoreTemplate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '分数显示模板',
            'en-US': 'Score template',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '分数显示模板',
            'en-US': 'score template',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'clearable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否可以重置值为 0',
            'en-US': 'clearable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否可以重置值为 0',
            'en-US': 'whether value can be reset to 0',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'id',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '原生 id 属性',
            'en-US': 'Native id attribute',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生 id 属性',
            'en-US': 'native id attribute',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'ariaLabel',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'ariaLabel',
            'en-US': 'ariaLabel',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '和 Rate 的 aria-label 属性保持一致',
            'en-US': 'same as aria-label in Rate',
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
            'zh-CN': '分值改变时触发',
            'en-US': 'Triggers when rate value is changed',
          },
          template:
            "onChange(...args, extParams) {\n  // Triggers when rate value is changed\n  console.log('onChange', ...args)\n}",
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
        'zh-CN': '评分',
        'en-US': 'Rate',
      },
      screenshot: './screenshots/rate.webp',
      schema: {
        componentName: 'ElRate',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
