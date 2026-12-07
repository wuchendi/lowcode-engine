import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (progress); see https://antdv.com/components/progress-cn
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
  docUrl: 'https://antdv.com/components/progress-cn',
  devMode: 'proCode',
  configure: {
    props: [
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
            'en-US': 'The template function of the content',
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
            'en-US': 'To set the completion percentage',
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
              'Whether to display the progress value and the status icon',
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
              'To set the status of the Progress, options: success exception normal active(line only)',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'strokeColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '进度条的色彩',
            'en-US': 'strokeColor',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '进度条的色彩',
            'en-US': 'The color of progress bar',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
      },
      {
        name: 'strokeLinecap',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '进度条的样式',
            'en-US': 'strokeLinecap',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '进度条的样式',
            'en-US': 'To set the style of the progress linecap',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'round',
                value: 'round',
              },
              {
                title: 'butt',
                value: 'butt',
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
        name: 'success',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '成功进度条相关配置',
            'en-US': 'success',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '成功进度条相关配置',
            'en-US': 'Configs of successfully progress bar',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'html 标签 title',
            'en-US': 'Html dom title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'html 标签 title',
            'en-US': 'html dom title',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'trailColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '未完成的分段的颜色',
            'en-US': 'trailColor',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '未完成的分段的颜色',
            'en-US': 'The color of unfilled part',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
      },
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
            'en-US': 'To set the type, options: line circle dashboard',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'line',
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '进度条的尺寸',
            'en-US': 'Progress size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '进度条的尺寸',
            'en-US': 'Progress size',
          },
        },
        setter: [
          {
            componentName: 'RadioGroupSetter',
            props: {
              options: [
                {
                  title: 'small',
                  value: 'small',
                },
                {
                  title: 'default',
                  value: 'default',
                },
              ],
            },
          },
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 'default',
      },
      {
        name: 'steps',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '进度条总共步数',
            'en-US': 'The total step count',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '进度条总共步数',
            'en-US': 'The total step count',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'strokeWidth',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '圆形进度条线的宽度',
            'en-US': 'strokeWidth',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '圆形进度条线的宽度，单位是进度条画布宽度的百分比',
            'en-US':
              'To set the width of the circular progress, unit: percentage of the canvas width',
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
            'zh-CN': '仪表盘进度条缺口角度，可取值 0 ~ 295',
            'en-US': 'The gap degree of half circle, 0 ~ 295',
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
            'en-US': 'The gap position, options: top bottom left right',
          },
        },
        setter: {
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
