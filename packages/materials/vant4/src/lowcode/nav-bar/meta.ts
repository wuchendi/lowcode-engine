import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (nav-bar); see https://vant-ui.github.io/vant/#/zh-CN/nav-bar
const meta = {
  componentName: 'VanNavBar',
  title: {
    type: 'i18n',
    'zh-CN': '导航栏',
    'en-US': 'NavBar',
  },
  description: {
    type: 'i18n',
    'zh-CN': '为页面提供导航功能，常用于页面顶部。',
    'en-US':
      'Provide navigation function for the page, often used at the top of the page.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '导航组件',
    'en-US': 'Navigation Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/nav-bar',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标题',
            'en-US': 'Title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题',
            'en-US': 'Title',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'leftText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '左侧文案',
            'en-US': 'Left Text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '左侧文案',
            'en-US': 'Left Text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'rightText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '右侧文案',
            'en-US': 'Right Text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '右侧文案',
            'en-US': 'Right Text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'leftDisabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用左侧按钮',
            'en-US': 'leftDisabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用左侧按钮，禁用时透明度降低，且无法点击',
            'en-US':
              'Whether to disable the left button, decrease opacity and make it unclickable',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'rightDisabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用右侧按钮',
            'en-US': 'rightDisabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用右侧按钮，禁用时透明度降低，且无法点击',
            'en-US':
              'Whether to disable the right button, decrease opacity and make it unclickable',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'leftArrow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示左侧箭头',
            'en-US': 'leftArrow',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示左侧箭头',
            'en-US': 'Whether to show left arrow',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'border',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示下边框',
            'en-US': 'border',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示下边框',
            'en-US': 'Whether to show bottom border',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'fixed',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否固定在顶部',
            'en-US': 'Whether to fixed top',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否固定在顶部',
            'en-US': 'Whether to fixed top',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '固定在顶部时',
            'en-US': 'placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '固定在顶部时，是否在标签位置生成一个等高的占位元素',
            'en-US': 'Whether to generate a placeholder element when fixed',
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
            'zh-CN': '导航栏 z-index',
            'en-US': 'Z-index',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '导航栏 z-index',
            'en-US': 'Z-index',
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
        name: 'safeAreaInsetTop',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启顶部安全区适配',
            'en-US': 'safeAreaInsetTop',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启顶部安全区适配',
            'en-US': 'Whether to enable top safe area adaptation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'clickable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启两侧按钮的点击反馈',
            'en-US': 'clickable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启两侧按钮的点击反馈',
            'en-US':
              'Whether to show click feedback when the left or right content is clicked',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'left',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义左侧区域内容',
            'en-US': 'Custom left side content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义左侧区域内容',
            'en-US': 'Custom left side content',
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
      {
        name: 'right',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义右侧区域内容',
            'en-US': 'Custom right side content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义右侧区域内容',
            'en-US': 'Custom right side content',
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
      events: [
        {
          name: 'onClickLeft',
          description: {
            type: 'i18n',
            'zh-CN': '点击左侧按钮时触发',
            'en-US': 'Emitted when the left button is clicked',
          },
          template:
            "onClickLeft(extParams) {\n  // Emitted when the left button is clicked\n  console.log('onClickLeft', extParams)\n}",
        },
        {
          name: 'onClickRight',
          description: {
            type: 'i18n',
            'zh-CN': '点击右侧按钮时触发',
            'en-US': 'Emitted when the right button is clicked',
          },
          template:
            "onClickRight(extParams) {\n  // Emitted when the right button is clicked\n  console.log('onClickRight', extParams)\n}",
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
        'zh-CN': '导航栏',
        'en-US': 'NavBar',
      },
      screenshot: './screenshots/nav-bar.webp',
      schema: {
        componentName: 'VanNavBar',
        props: {
          title: '导航栏',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
