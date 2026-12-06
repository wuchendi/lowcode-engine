import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (rate); see https://element.eleme.cn/#/zh-CN/component/rate
const meta = {
  componentName: 'ElRate',
  title: {
    type: 'i18n',
    'zh-CN': '评分',
    'en-US': 'Rate',
  },
  description: {
    type: 'i18n',
    'zh-CN': '评分组件',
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/rate',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '绑定值',
            'en-US': 'Binding value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '绑定值',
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
        defaultValue: '#C6D1DE',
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
        defaultValue: '#EFF2F7',
      },
      {
        name: 'iconClasses',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'icon 的类名',
            'en-US': 'Class names of icons',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'icon 的类名。若传入数组，共有 3 个元素，为 3 个分段所对应的类名；若传入对象，可自定义分段，键名为分段的界限值，键值为对应的类名',
            'en-US':
              'class names of icons. If array, ot should have 3 elements, each of which corresponds with a score level, else if object, the key should be threshold value between two levels, and the value should be corresponding icon class',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: {
                componentName: 'CIconSetter',
                props: {
                  library: 'element',
                },
              },
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'voidIconClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '未选中 icon 的类名',
            'en-US': 'voidIconClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '未选中 icon 的类名',
            'en-US': 'class name of unselected icons',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 'el-icon-star-off',
      },
      {
        name: 'disabledVoidIconClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'disabledVoidIconClass',
            'en-US': 'disabledVoidIconClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '只读时未选中 icon 的类名',
            'en-US': 'class name of unselected read-only icons',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 'el-icon-star-on',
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
            'zh-CN': '是否显示当前分数，show-score 和 show-text 不能同时为真',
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
        defaultValue: '#1F2D3D',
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
            "onChange(extParams) {\n  // Triggers when rate value is changed\n  console.log('onChange', extParams)\n}",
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
