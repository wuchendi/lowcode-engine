import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (affix); see https://antdv.com/components/affix-cn
const meta = {
  componentName: 'AAffix',
  title: {
    type: 'i18n',
    'zh-CN': '固钉',
    'en-US': 'Affix',
  },
  description: {
    type: 'i18n',
    'zh-CN': '将页面元素钉在可视范围。',
    'en-US':
      'Wrap Affix around another component to make it stick the viewport.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '其他',
    'en-US': 'Other',
  },
  docUrl: 'https://antdv.com/components/affix-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'offsetBottom',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'offsetBottom',
            'en-US': 'offsetBottom',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '距离窗口底部达到指定偏移量后触发',
            'en-US': 'Offset from the bottom of the viewport (in pixels)',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'offsetTop',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'offsetTop',
            'en-US': 'offsetTop',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '距离窗口顶部达到指定偏移量后触发',
            'en-US': 'Offset from the top of the viewport (in pixels)',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'target',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'target',
            'en-US': 'target',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '设置 Affix 需要监听其滚动事件的元素，值为一个返回对应 DOM 元素的函数',
            'en-US': 'Specifies the scrollable area DOM node',
          },
        },
        setter: 'FunctionSetter',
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
            'zh-CN': '固定状态改变时触发的回调函数',
            'en-US': 'Callback for when Affix state is changed',
          },
          template:
            "onChange(extParams) {\n  // Callback for when Affix state is changed\n  console.log('onChange', extParams)\n}",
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
        'zh-CN': '固钉',
        'en-US': 'Affix',
      },
      screenshot: './screenshots/affix.webp',
      schema: {
        componentName: 'AAffix',
        children: [
          {
            componentName: 'AButton',
            props: {},
            children: '固钉',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
