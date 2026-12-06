import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (progress); see https://vant-ui.github.io/vant/#/zh-CN/progress
const meta = {
  componentName: 'VanProgress',
  title: {
    type: 'i18n',
    'zh-CN': '进度条',
    'en-US': 'Progress',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于展示操作的当前进度。',
    'en-US': 'Used to show the current progress of the operation.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/progress',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'percentage',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '进度百分比',
            'en-US': 'Percentage',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '进度百分比',
            'en-US': 'Percentage',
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
        name: 'strokeWidth',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '进度条粗细',
            'en-US': 'Stroke width',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '进度条粗细，默认单位为px',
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
        defaultValue: '4px',
      },
      {
        name: 'color',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '进度条颜色',
            'en-US': 'Color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '进度条颜色',
            'en-US': 'Color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#1989fa',
      },
      {
        name: 'trackColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '轨道颜色',
            'en-US': 'Track color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '轨道颜色',
            'en-US': 'Track color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#e5e5e5',
      },
      {
        name: 'pivotText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '进度文字内容',
            'en-US': 'Pivot text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '进度文字内容',
            'en-US': 'Pivot text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'pivotColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '进度文字背景色',
            'en-US': 'Pivot text background color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '进度文字背景色',
            'en-US': 'Pivot text background color',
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
            'zh-CN': '进度文字颜色',
            'en-US': 'Pivot text color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '进度文字颜色',
            'en-US': 'Pivot text color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: 'white',
      },
      {
        name: 'inactive',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否置灰',
            'en-US': 'Whether to be gray',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否置灰',
            'en-US': 'Whether to be gray',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'showPivot',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示进度文字',
            'en-US': 'Whether to show text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示进度文字',
            'en-US': 'Whether to show text',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'pivot',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义进度文字',
            'en-US': 'Custom pivot content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义进度文字',
            'en-US': 'Custom pivot content',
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
        componentName: 'VanProgress',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
