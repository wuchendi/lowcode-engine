import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (anchor); see https://antdv.com/components/anchor-cn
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
  docUrl: 'https://antdv.com/components/anchor-cn',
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
            'zh-CN': 'showInkInFixed',
            'en-US': 'showInkInFixed',
          },
          tip: {
            type: 'i18n',
            'zh-CN': ':affix="false" 时是否显示小方块',
            'en-US': 'Whether show ink-square when ：affix="false"',
          },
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
        name: 'items',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数据化配置选项内容',
            'en-US': 'items',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '数据化配置选项内容，支持通过 children 嵌套',
            'en-US':
              'Data configuration option content, support nesting through children',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: {
                componentName: 'ObjectSetter',
                initialValue: {
                  type: 'JSFunction',
                  value:
                    '() => ({"key":Math.random().toString(36).slice(2, 8),"href":"#","title":"链接"})',
                },
                props: {
                  config: {
                    items: [
                      {
                        name: 'key',
                        title: {
                          type: 'i18n',
                          'zh-CN': '唯一标识',
                          'en-US': 'Key',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                      {
                        name: 'href',
                        title: {
                          type: 'i18n',
                          'zh-CN': '地址',
                          'en-US': 'URL',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                      {
                        name: 'title',
                        title: {
                          type: 'i18n',
                          'zh-CN': '标题',
                          'en-US': 'Title',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                      {
                        name: 'target',
                        title: {
                          type: 'i18n',
                          'zh-CN': '打开方式',
                          'en-US': 'Target',
                        },
                        setter: 'StringSetter',
                      },
                    ],
                  },
                },
              },
              childrenKey: 'children',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'direction',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '导航方向',
            'en-US': 'Anchor direction',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置导航方向',
            'en-US': 'Set Anchor direction',
          },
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
        name: 'customTitle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'customTitle',
            'en-US': 'customTitle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '使用插槽自定义选项 title',
            'en-US': 'custom option title by slot',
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
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '监听锚点链接改变',
            'en-US': 'Listening for anchor link change',
          },
          template:
            "onChange(extParams) {\n  // Listening for anchor link change\n  console.log('onChange', extParams)\n}",
        },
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
        'zh-CN': '锚点',
        'en-US': 'Anchor',
      },
      screenshot: './screenshots/anchor.webp',
      schema: {
        componentName: 'AAnchor',
        props: {
          affix: false,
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
