import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (progress); see https://element.eleme.cn/#/zh-CN/component/progress
const meta = {
  componentName: 'ElProgress',
  title: {
    type: 'i18n',
    'zh-CN': '进度条',
    'en-US': 'Progress',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于展示操作进度，告知用户当前状态和预期。',
    'en-US':
      'Progress is used to show the progress of current operation, and inform the user the current status.',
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/progress',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'percentage',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '**百分比',
            'en-US': 'Percentage',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '**百分比（必填）**',
            'en-US': 'percentage, **required**',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '进度条类型',
            'en-US': 'type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '进度条类型',
            'en-US': 'the type of progress bar',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'line',
                value: 'line',
              },
              {
                title: 'circle',
                value: 'circle',
              },
              {
                title: 'dashboard',
                value: 'dashboard',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'line',
      },
      {
        name: 'strokeWidth',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '进度条的宽度',
            'en-US': 'strokeWidth',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '进度条的宽度，单位 px',
            'en-US': 'the width of progress bar',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 6,
      },
      {
        name: 'textInside',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '进度条显示文字内置在进度条内',
            'en-US': 'textInside',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '进度条显示文字内置在进度条内（只在 type=line 时可用）',
            'en-US':
              "whether to place the percentage inside progress bar, only works when type is 'line'",
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'status',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '进度条当前状态',
            'en-US': 'status',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '进度条当前状态',
            'en-US': 'the current status of progress bar',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'success',
                value: 'success',
              },
              {
                title: 'exception',
                value: 'exception',
              },
              {
                title: 'warning',
                value: 'warning',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'color',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '进度条背景色',
            'en-US': 'color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '进度条背景色（会覆盖 status 状态颜色）',
            'en-US': 'background color of progress bar. Overrides status prop',
          },
        },
        setter: [
          {
            componentName: 'ColorSetter',
          },
          {
            componentName: 'JsonSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'width',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '环形进度条画布宽度',
            'en-US': 'width',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '环形进度条画布宽度（只在 type 为 circle 或 dashboard 时可用）',
            'en-US': 'the canvas width of circle progress bar',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 126,
      },
      {
        name: 'showText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示进度条文字内容',
            'en-US': 'Whether to show percentage',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示进度条文字内容',
            'en-US': 'whether to show percentage',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'strokeLinecap',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'strokeLinecap',
            'en-US': 'strokeLinecap',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'circle/dashboard 类型路径两端的形状',
            'en-US': 'circle/dashboard type shape at the end path',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'butt',
                value: 'butt',
              },
              {
                title: 'round',
                value: 'round',
              },
              {
                title: 'square',
                value: 'square',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'round',
      },
      {
        name: 'format',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定进度条文字内容',
            'en-US': 'Custom text format',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定进度条文字内容',
            'en-US': 'custom text format',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'defineBackColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定进度条底色',
            'en-US': 'defineBackColor',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定进度条底色（支持 hex 格式）',
            'en-US': 'background color of progress bar (hex format)',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
      },
      {
        name: 'textColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定进度条字体颜色',
            'en-US': 'textColor',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定进度条字体颜色（支持 hex 格式）',
            'en-US': 'text color of progress bar (hex format)',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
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
        'zh-CN': '进度条',
        'en-US': 'Progress',
      },
      screenshot: './screenshots/progress.webp',
      schema: {
        componentName: 'ElProgress',
        props: {
          percentage: 0,
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
