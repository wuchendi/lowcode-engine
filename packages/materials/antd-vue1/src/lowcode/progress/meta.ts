import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (progress); see https://1x.antdv.com/components/progress-cn/
const meta = {
  componentName: 'AProgress',
  title: {
    type: 'i18n',
    'zh-CN': '进度条',
    'en-US': 'Progress',
  },
  description: {
    type: 'i18n',
    'zh-CN': '展示操作的当前进度。',
    'en-US': 'Display the current progress of an operation flow.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '反馈',
    'en-US': 'Feedback',
  },
  docUrl: 'https://1x.antdv.com/components/progress-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '类型',
            'en-US': 'To set the type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '类型，可选 line circle dashboard',
            'en-US': 'to set the type, options: line circle dashboard',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'line',
      },
      {
        name: 'format',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '内容的模板函数',
            'en-US': 'format',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '内容的模板函数',
            'en-US': 'template function of the content',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'percent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '百分比',
            'en-US': 'percent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '百分比',
            'en-US': 'to set the completion percentage',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'showInfo',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示进度数值或状态图标',
            'en-US': 'showInfo',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示进度数值或状态图标',
            'en-US':
              'whether to display the progress value and the status icon',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'status',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '状态',
            'en-US': 'status',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '状态，可选：success exception normal active(仅限 line)',
            'en-US':
              'to set the status of the Progress, options: success exception normal active(line only)',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
            'zh-CN': 'strokeLinecap',
            'en-US': 'to set the style of the progress linecap',
          },
        },
        setter: [
          {
            componentName: 'RadioGroupSetter',
            props: {
              options: [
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
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 'round',
      },
      {
        name: 'strokeColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '进度条的色彩',
            'en-US': 'Color of progress bar',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '进度条的色彩',
            'en-US': 'color of progress bar',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
      },
      {
        name: 'successPercent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '已完成的分段百分比',
            'en-US': 'Segmented success percent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '已完成的分段百分比',
            'en-US': 'segmented success percent',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'strokeWidth',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '进度条线的宽度',
            'en-US': 'strokeWidth',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '进度条线的宽度，单位 px',
            'en-US': 'to set the width of the progress bar, unit: px',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'width',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '圆形进度条画布宽度',
            'en-US': 'width',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '圆形进度条画布宽度，单位 px',
            'en-US':
              'to set the canvas width of the circular progress, unit: px',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'gapDegree',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '仪表盘进度条缺口角度',
            'en-US': 'gapDegree',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '仪表盘进度条缺口角度，可取值 0 ~ 360',
            'en-US': 'the gap degree of half circle, 0 ~ 360',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'gapPosition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '仪表盘进度条缺口位置',
            'en-US': 'The gap position',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '仪表盘进度条缺口位置',
            'en-US': 'the gap position, options: top bottom left right',
          },
        },
        setter: [
          {
            componentName: 'RadioGroupSetter',
            props: {
              options: [
                {
                  title: 'top',
                  value: 'top',
                },
                {
                  title: 'bottom',
                  value: 'bottom',
                },
                {
                  title: 'left',
                  value: 'left',
                },
                {
                  title: 'right',
                  value: 'right',
                },
              ],
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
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
        componentName: 'AProgress',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
