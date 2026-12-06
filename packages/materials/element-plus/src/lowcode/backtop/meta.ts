import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (backtop); see https://element-plus.org/zh-CN/component/backtop.html
const meta = {
  componentName: 'ElBacktop',
  title: {
    type: 'i18n',
    'zh-CN': '回到顶部',
    'en-US': 'Backtop',
  },
  description: {
    type: 'i18n',
    'zh-CN': '返回页面顶部的操作按钮。',
    'en-US': 'A button to back to top.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '导航组件',
    'en-US': 'Navigation',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/backtop.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'target',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '触发滚动的对象',
            'en-US': 'target',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '触发滚动的对象',
            'en-US': 'the target to trigger scroll.',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'visibilityHeight',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '滚动高度达到此参数值才出现',
            'en-US': 'visibilityHeight',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '滚动高度达到此参数值才出现',
            'en-US':
              'the button will not show until the scroll height reaches this value.',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 200,
      },
      {
        name: 'right',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '控制其显示位置',
            'en-US': 'Right distance',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '控制其显示位置，距离页面右边距',
            'en-US': 'right distance.',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 40,
      },
      {
        name: 'bottom',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '控制其显示位置',
            'en-US': 'Bottom distance',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '控制其显示位置，距离页面底部距离',
            'en-US': 'bottom distance.',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 40,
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
            'zh-CN': '点击按钮触发的事件',
            'en-US': 'triggers when click.',
          },
          template:
            "onClick(extParams) {\n  // triggers when click.\n  console.log('onClick', extParams)\n}",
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
        'zh-CN': '回到顶部',
        'en-US': 'Backtop',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'ElBacktop',
        props: {},
        children: '回到顶部',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
