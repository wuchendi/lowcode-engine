import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (progress); see https://element-plus.org/zh-CN/component/progress.html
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
  docUrl: 'https://element-plus.org/zh-CN/component/progress.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'percentage',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'percentage',
            'en-US': 'Percentage',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'percentage',
            'en-US': 'percentage',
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
            'zh-CN': 'type',
            'en-US': 'type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'the type of progress bar',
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
            'zh-CN': 'strokeWidth',
            'en-US': 'strokeWidth',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'the width of progress bar',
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
            'zh-CN': 'textInside',
            'en-US': 'textInside',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              "whether to place the percentage inside progress bar, only works when type is 'line'",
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
            'zh-CN': 'status',
            'en-US': 'status',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'the current status of progress bar',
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
        name: 'indeterminate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'indeterminate',
            'en-US': 'Indeterminate progress',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'set indeterminate progress',
            'en-US': 'set indeterminate progress',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'duration',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'duration',
            'en-US': 'duration',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'control the animation duration of indeterminate progress or striped flow progress',
            'en-US':
              'control the animation duration of indeterminate progress or striped flow progress',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 3,
      },
      {
        name: 'color',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'color',
            'en-US': 'color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'background color of progress bar. Overrides status prop',
            'en-US': 'background color of progress bar. Overrides status prop',
          },
        },
        setter: [
          {
            componentName: 'ColorSetter',
          },
          {
            componentName: 'NumberSetter',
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
            'zh-CN': 'width',
            'en-US': 'width',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'the canvas width of circle progress bar',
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
            'zh-CN': 'showText',
            'en-US': 'Whether to show percentage',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether to show percentage',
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
            'zh-CN': 'circle/dashboard type shape at the end path',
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
            'zh-CN': 'format',
            'en-US': 'Custom text format',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'custom text format',
            'en-US': 'custom text format',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'striped',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'striped',
            'en-US': 'striped',
          },
          tip: {
            type: 'i18n',
            'zh-CN': "stripe over the progress bar's color",
            'en-US': "stripe over the progress bar's color",
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'stripedFlow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'stripedFlow',
            'en-US': 'stripedFlow',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'get the stripes to flow',
            'en-US': 'get the stripes to flow',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
