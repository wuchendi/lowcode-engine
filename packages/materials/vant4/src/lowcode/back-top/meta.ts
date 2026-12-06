import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (back-top); see https://vant-ui.github.io/vant/#/zh-CN/back-top
const meta = {
  componentName: 'VanBackTop',
  title: {
    type: 'i18n',
    'zh-CN': '回到顶部',
    'en-US': 'BackTop',
  },
  description: {
    type: 'i18n',
    'zh-CN': '返回页面顶部的操作按钮。',
    'en-US': 'A button to back to top.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/back-top',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'target',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '触发滚动的目标对象',
            'en-US': 'target',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '触发滚动的目标对象，支持传入选择器或 DOM 元素，默认最近的父级滚动容器',
            'en-US':
              'Can be a selector or a DOM ELement, default closest parent scrolling container',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'right',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '距离页面右侧的距离',
            'en-US': 'right',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '距离页面右侧的距离，默认单位为 px',
            'en-US': 'Right distance of the page, the default unit is px',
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
        defaultValue: '30',
      },
      {
        name: 'bottom',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '距离页面底部的距离',
            'en-US': 'bottom',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '距离页面底部的距离，默认单位为 px',
            'en-US': 'Bottom distance of the page, the default unit is px',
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
        name: 'offset',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'offset',
            'en-US': 'offset',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '滚动高度达到此参数值时才显示组件',
            'en-US':
              'The component will not display until the scroll offset reaches this value',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 200,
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
      {
        name: 'immediate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否瞬间滚动到顶部',
            'en-US': 'immediate',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否瞬间滚动到顶部',
            'en-US': 'Whether to scroll to top immediately',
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
            'zh-CN': '组件的 z-index 层级',
            'en-US': 'zIndex',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置组件的 z-index 层级',
            'en-US': 'Set the z-index to a fixed value',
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
            'en-US': 'Emitted when Component is clicked',
          },
          template:
            "onClick(extParams) {\n  // Emitted when Component is clicked\n  console.log('onClick', extParams)\n}",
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
        'en-US': 'BackTop',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'VanBackTop',
        props: {},
        children: '回到顶部',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
