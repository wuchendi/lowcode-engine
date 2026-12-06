import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (sticky); see https://vant-ui.github.io/vant/v2/#/zh-CN/sticky
const meta = {
  componentName: 'VanSticky',
  title: {
    type: 'i18n',
    'zh-CN': '粘性布局',
    'en-US': 'Sticky',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      'Sticky 组件与 CSS 中position: sticky属性实现的效果一致，当组件在屏幕范围内时，会按照正常的布局排列，当组件滚出屏幕范围时，始终会固定在屏幕顶部。',
    'en-US': 'Sticky',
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
  docUrl: 'https://vant-ui.github.io/vant/v2/#/zh-CN/sticky',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'offsetTop',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '吸顶时与顶部的距离',
            'en-US': 'Offset top',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '吸顶时与顶部的距离，支持 px vw vh rem 单位，默认 px',
            'en-US': 'Offset top, supports px vw vh rem unit, default px',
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
        name: 'zIndex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '吸顶时的 z-index',
            'en-US': 'Z-index when sticky',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '吸顶时的 z-index',
            'en-US': 'z-index when sticky',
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
        defaultValue: '99',
      },
      {
        name: 'container',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '容器对应的 HTML 节点',
            'en-US': 'Container DOM',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '容器对应的 HTML 节点',
            'en-US': 'Container DOM',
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
            'zh-CN': '当吸顶状态改变时触发',
            'en-US': 'Emitted when sticky status changed',
          },
          template:
            "onChange(extParams) {\n  // Emitted when sticky status changed\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onScroll',
          description: {
            type: 'i18n',
            'zh-CN': '滚动时触发',
            'en-US': 'Emitted when scrolling',
          },
          template:
            "onScroll(extParams) {\n  // Emitted when scrolling\n  console.log('onScroll', extParams)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '粘性布局',
        'en-US': 'Sticky',
      },
      screenshot: './screenshots/sticky.webp',
      schema: {
        componentName: 'VanSticky',
        children: [
          {
            componentName: 'VanButton',
            props: {},
            children: '粘性布局',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
