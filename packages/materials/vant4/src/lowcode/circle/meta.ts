import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (circle); see https://vant-ui.github.io/vant/#/zh-CN/circle
const meta = {
  componentName: 'VanCircle',
  title: {
    type: 'i18n',
    'zh-CN': '环形进度条',
    'en-US': 'Circle',
  },
  description: {
    type: 'i18n',
    'zh-CN': '圆环形的进度条组件，支持进度渐变动画。',
    'en-US':
      'Circular progress bar component, and supports gradient color animation.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '展示组件',
    'en-US': 'Display Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/circle',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model:current-rate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前进度',
            'en-US': 'Current rate',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前进度',
            'en-US': 'Current rate',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'rate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '目标进度',
            'en-US': 'Target rate',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '目标进度',
            'en-US': 'Target rate',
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
        defaultValue: '100',
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '圆环直径',
            'en-US': 'Circle size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '圆环直径，默认单位为 px',
            'en-US': 'Circle size',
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
        defaultValue: '100px',
      },
      {
        name: 'color',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '进度条颜色',
            'en-US': 'Progress color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '进度条颜色，传入对象格式可以定义渐变色',
            'en-US': 'Progress color, passing object to render gradient',
          },
        },
        setter: [
          {
            componentName: 'ColorSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
        defaultValue: '#1989fa',
      },
      {
        name: 'layerColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '轨道颜色',
            'en-US': 'Layer color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '轨道颜色',
            'en-US': 'Layer color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: 'white',
      },
      {
        name: 'fill',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '填充颜色',
            'en-US': 'Fill color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '填充颜色',
            'en-US': 'Fill color',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'none',
      },
      {
        name: 'speed',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '动画速度',
            'en-US': 'Animate speed（rate/s）',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '动画速度（单位为 rate/s）',
            'en-US': 'Animate speed（rate/s）',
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
        defaultValue: '0',
      },
      {
        name: 'text',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文字',
            'en-US': 'Text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文字',
            'en-US': 'Text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'strokeWidth',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '进度条宽度',
            'en-US': 'Stroke width',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '进度条宽度',
            'en-US': 'Stroke width',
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
        defaultValue: '40',
      },
      {
        name: 'strokeLinecap',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '进度条端点的形状',
            'en-US': 'Stroke linecap',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '进度条端点的形状，可选值为 square butt',
            'en-US': 'Stroke linecap, can be set to square butt',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'square',
                value: 'square',
              },
              {
                title: 'butt',
                value: 'butt',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'round',
      },
      {
        name: 'clockwise',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否顺时针增加',
            'en-US': 'Whether to be clockwise',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否顺时针增加',
            'en-US': 'Whether to be clockwise',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'startPosition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '进度起始位置',
            'en-US': 'Progress start position',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '进度起始位置，可选值为 left、right、bottom',
            'en-US':
              'Progress start position, can be set to left、right、bottom',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'left',
                value: 'left',
              },
              {
                title: 'right',
                value: 'right',
              },
              {
                title: 'bottom',
                value: 'bottom',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'top',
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
        'zh-CN': '环形进度条',
        'en-US': 'Circle',
      },
      screenshot: './screenshots/circle.webp',
      schema: {
        componentName: 'VanCircle',
        props: {
          text: '环形进度条',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
