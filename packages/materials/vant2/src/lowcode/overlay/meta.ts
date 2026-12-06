import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (overlay); see https://vant-ui.github.io/vant/v2/#/zh-CN/overlay
const meta = {
  componentName: 'VanOverlay',
  title: {
    type: 'i18n',
    'zh-CN': '遮罩层',
    'en-US': 'Overlay',
  },
  description: {
    type: 'i18n',
    'zh-CN': '创建一个遮罩层，用于强调特定的页面元素，并阻止用户进行其他操作。',
    'en-US': 'Overlay',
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
  docUrl: 'https://vant-ui.github.io/vant/v2/#/zh-CN/overlay',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'show',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示遮罩层',
            'en-US': 'Whether to show overlay',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示遮罩层',
            'en-US': 'Whether to show overlay',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'zIndex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'z-index 层级',
            'en-US': 'Z-index',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'z-index 层级',
            'en-US': 'z-index',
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
        defaultValue: '1',
      },
      {
        name: 'duration',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '动画时长',
            'en-US': 'Animation duration',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '动画时长，单位秒',
            'en-US': 'Animation duration',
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
        defaultValue: '0.3',
      },
      {
        name: 'className',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义类名',
            'en-US': 'ClassName',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义类名',
            'en-US': 'ClassName',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'customStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义样式',
            'en-US': 'customStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义样式',
            'en-US': 'customStyle',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'lockScroll',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否锁定背景滚动',
            'en-US': 'lockScroll',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否锁定背景滚动，锁定时蒙层里的内容也将无法滚动',
            'en-US': 'Whether to lock background scroll',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
            'zh-CN': '点击时触发',
            'en-US': 'Emitted when component is clicked',
          },
          template:
            "onClick(extParams) {\n  // Emitted when component is clicked\n  console.log('onClick', extParams)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
      isModal: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '遮罩层',
        'en-US': 'Overlay',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'VanOverlay',
        props: {},
        children: '遮罩层',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
