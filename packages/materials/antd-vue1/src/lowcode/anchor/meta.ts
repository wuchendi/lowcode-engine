import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (anchor); see https://1x.antdv.com/components/anchor-cn/
const meta = {
  componentName: 'AAnchor',
  title: {
    type: 'i18n',
    'zh-CN': '锚点',
    'en-US': 'Anchor',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于跳转到页面指定位置。',
    'en-US': 'Hyperlinks to scroll on one page.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '导航',
    'en-US': 'Navigation',
  },
  docUrl: 'https://1x.antdv.com/components/anchor-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'affix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '固定模式',
            'en-US': 'Fixed mode of Anchor',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '固定模式',
            'en-US': 'Fixed mode of Anchor',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'bounds',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '锚点区域边界',
            'en-US': 'bounds',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '锚点区域边界',
            'en-US': 'Bounding distance of anchor area',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'getContainer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定滚动的容器',
            'en-US': 'Scrolling container',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定滚动的容器',
            'en-US': 'Scrolling container',
          },
        },
        setter: 'FunctionSetter',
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
            'en-US':
              'Pixels to offset from top when calculating position of scroll',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'showInkInFixed',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '固定模式是否显示小圆点',
            'en-US': 'showInkInFixed',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '固定模式是否显示小圆点',
            'en-US': 'Whether show ink-balls in Fixed mode',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'wrapperClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '容器的类名',
            'en-US': 'wrapperClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '容器的类名',
            'en-US': 'The class name of the container',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'wrapperStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '容器样式',
            'en-US': 'wrapperStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '容器样式',
            'en-US': 'The style of the container',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'getCurrentAnchor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义高亮的锚点',
            'en-US': 'Customize the anchor highlight',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义高亮的锚点',
            'en-US': 'Customize the anchor highlight',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'targetOffset',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '锚点滚动偏移量',
            'en-US': 'Anchor scroll offset',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '锚点滚动偏移量，默认与 offsetTop 相同，例子',
            'en-US': 'Anchor scroll offset, default as offsetTop, example',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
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
            'zh-CN': 'click 事件的 handler',
            'en-US': 'set the handler to handle click event',
          },
          template:
            "onClick(extParams) {\n  // set the handler to handle click event\n  console.log('onClick', extParams)\n}",
        },
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '监听锚点链接改变',
            'en-US': 'Listening for anchor link change',
          },
          template:
            "onChange(extParams) {\n  // Listening for anchor link change\n  console.log('onChange', extParams)\n}",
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
        'zh-CN': '锚点',
        'en-US': 'Anchor',
      },
      screenshot: './screenshots/anchor.webp',
      schema: {
        componentName: 'AAnchor',
        props: {
          affix: false,
        },
        children: [
          {
            componentName: 'AAnchorLink',
            props: {
              href: '#a',
              title: '锚点一',
            },
          },
          {
            componentName: 'AAnchorLink',
            props: {
              href: '#b',
              title: '锚点二',
            },
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
