import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (anchor); see https://ant.design/components/anchor-cn
const meta = {
  componentName: 'Anchor',
  title: '锚点',
  group: 'Ant Design 组件',
  category: '导航',
  docUrl: 'https://ant.design/components/anchor-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'affix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '固定模式',
            'en-US': 'affix',
          },
          tip: '固定模式',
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
          tip: '锚点区域边界',
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 5,
      },
      {
        name: 'getContainer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定滚动的容器',
            'en-US': 'getContainer',
          },
          tip: '指定滚动的容器',
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'getCurrentAnchor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义高亮的锚点',
            'en-US': 'getCurrentAnchor',
          },
          tip: '自定义高亮的锚点',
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
        name: 'offsetTop',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'offsetTop',
            'en-US': 'offsetTop',
          },
          tip: '距离窗口顶部达到指定偏移量后触发',
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'showInkInFixed',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'showInkInFixed',
            'en-US': 'showInkInFixed',
          },
          tip: 'affix={false} 时是否显示小方块',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'targetOffset',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '锚点滚动偏移量',
            'en-US': 'targetOffset',
          },
          tip: '锚点滚动偏移量，默认与 offsetTop 相同，例子',
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'items',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数据化配置选项内容',
            'en-US': 'items',
          },
          tip: '数据化配置选项内容，支持通过 children 嵌套',
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'direction',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '导航方向',
            'en-US': 'direction',
          },
          tip: '设置导航方向',
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'vertical',
                value: 'vertical',
              },
              {
                title: 'horizontal',
                value: 'horizontal',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'vertical',
      },
      {
        name: 'replace',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'replace',
            'en-US': 'replace',
          },
          tip: '替换浏览器历史记录中项目的 href 而不是推送它',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onChange',
          description: '监听锚点链接改变',
          template:
            "onChange(...args) {\n  // 监听锚点链接改变\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onClick',
          description: 'click 事件的 handler',
          template:
            "onClick(...args) {\n  // click 事件的 handler\n  console.log('onClick', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '锚点',
      screenshot: './screenshots/anchor.webp',
      schema: {
        componentName: 'Anchor',
        props: {
          items: [
            {
              key: '1',
              href: '#a',
              title: '锚点一',
            },
            {
              key: '2',
              href: '#b',
              title: '锚点二',
            },
          ],
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
