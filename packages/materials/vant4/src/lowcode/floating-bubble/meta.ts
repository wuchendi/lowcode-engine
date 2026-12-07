import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (floating-bubble); see https://vant-ui.github.io/vant/#/zh-CN/floating-bubble
const meta = {
  componentName: 'VanFloatingBubble',
  title: {
    type: 'i18n',
    'zh-CN': '浮动气泡',
    'en-US': 'FloatingBubble',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '悬浮在页面边缘的可点击气泡。请升级 vant 到 >= 4.6.0 版本来使用该组件。',
    'en-US':
      'Clickable bubbles that hover around the edge of the page. Please upgrade vant to >= v4.6.0 before using this component.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '反馈组件',
    'en-US': 'Action Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/floating-bubble',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model:offset',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '控制气泡位置',
            'en-US': 'Control bubble position',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '控制气泡位置',
            'en-US': 'Control bubble position',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'axis',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '拖拽的方向',
            'en-US': 'Drag direction',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '拖拽的方向，xy 代表自由拖拽，lock 代表禁止拖拽',
            'en-US':
              'Drag direction, xy stands for free drag, lock stands for disable drag',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'x',
                value: 'x',
              },
              {
                title: 'y',
                value: 'y',
              },
              {
                title: 'xy',
                value: 'xy',
              },
              {
                title: 'lock',
                value: 'lock',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'y',
      },
      {
        name: 'magnetic',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自动磁吸的方向',
            'en-US': 'magnetic',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自动磁吸的方向',
            'en-US': 'Direction of automatic magnetic absorption',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'x',
                value: 'x',
              },
              {
                title: 'y',
                value: 'y',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '气泡图标名称或图片链接',
            'en-US': 'Bubble icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '气泡图标名称或图片链接，等同于 Icon 组件的 name 属性',
            'en-US': 'Bubble icon',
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
        name: 'gap',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '气泡与窗口的最小间距',
            'en-US': 'gap',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '气泡与窗口的最小间距，单位为 px',
            'en-US': 'Minimum gap between the bubble and the window, unit px',
          },
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 24,
      },
      {
        name: 'teleport',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定挂载的节点',
            'en-US': 'teleport',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定挂载的节点，等同于 Teleport 组件的 to 属性',
            'en-US': 'Specifies a target element where BackTop will be mounted',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'body',
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onClick',
          description: {
            type: 'i18n',
            'zh-CN': '点击组件时触发',
            'en-US': 'Triggered when a component is clicked',
          },
          template:
            "onClick(extParams) {\n  // Triggered when a component is clicked\n  console.log('onClick', extParams)\n}",
        },
        {
          name: 'onOffsetChange',
          description: {
            type: 'i18n',
            'zh-CN': '由用户拖拽导致位置改变后触发',
            'en-US': 'Triggered when the position changes due to user dragging',
          },
          template:
            "onOffsetChange(extParams) {\n  // Triggered when the position changes due to user dragging\n  console.log('onOffsetChange', extParams)\n}",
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
        'zh-CN': '浮动气泡',
        'en-US': 'FloatingBubble',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'VanFloatingBubble',
        props: {},
        children: '浮动气泡',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
