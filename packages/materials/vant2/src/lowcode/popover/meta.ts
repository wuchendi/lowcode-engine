import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (popover); see https://vant-ui.github.io/vant/v2/#/zh-CN/popover
const meta = {
  componentName: 'VanPopover',
  title: {
    type: 'i18n',
    'zh-CN': '气泡弹出框',
    'en-US': 'Popover',
  },
  description: {
    type: 'i18n',
    'zh-CN': '弹出式的气泡菜单，2.11 版本开始支持此组件。',
    'en-US': 'Popover',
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
  docUrl: 'https://vant-ui.github.io/vant/v2/#/zh-CN/popover',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示气泡弹出层',
            'en-US': 'Whether to show Popover',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示气泡弹出层',
            'en-US': 'Whether to show Popover',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'actions',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选项列表',
            'en-US': 'Actions',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选项列表',
            'en-US': 'Actions',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: {
                componentName: 'ObjectSetter',
                initialValue: {
                  text: '选项',
                },
                props: {
                  config: {
                    items: [
                      {
                        name: 'text',
                        title: {
                          type: 'i18n',
                          'zh-CN': '文本',
                          'en-US': 'Text',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                      {
                        name: 'icon',
                        title: {
                          type: 'i18n',
                          'zh-CN': '图标',
                          'en-US': 'Icon',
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
                        isRequired: true,
                      },
                      {
                        name: 'disabled',
                        title: {
                          type: 'i18n',
                          'zh-CN': '是否禁用',
                          'en-US': 'Disabled',
                        },
                        setter: 'BoolSetter',
                      },
                    ],
                  },
                },
              },
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'placement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '弹出位置',
            'en-US': 'Placement',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '弹出位置',
            'en-US': 'Placement',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'bottom',
      },
      {
        name: 'theme',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '主题风格',
            'en-US': 'theme',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '主题风格，可选值为 dark',
            'en-US': 'Theme，can be set to dark',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'light',
      },
      {
        name: 'trigger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '触发方式',
            'en-US': 'trigger',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '触发方式，可选值为 click',
            'en-US': 'Trigger mode，can be set to click',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'offset',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '出现位置的偏移量',
            'en-US': 'Distance to reference',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '出现位置的偏移量',
            'en-US': 'Distance to reference',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'overlay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示遮罩层',
            'en-US': 'Whether to show overlay',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示遮罩层',
            'en-US': 'Whether to show overlay',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'closeOnClickAction',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在点击选项后关闭',
            'en-US': 'closeOnClickAction',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在点击选项后关闭',
            'en-US': 'Whether to close when clicking action',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'closeOnClickOutside',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在点击外部元素后关闭菜单',
            'en-US': 'closeOnClickOutside',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在点击外部元素后关闭菜单',
            'en-US': 'Whether to close when clicking outside',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'getContainer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定挂载的节点',
            'en-US': 'getContainer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定挂载的节点，用法示例',
            'en-US': 'Return the mount node for Popover',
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
        defaultValue: 'body',
      },
      {
        name: 'reference',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'reference',
            'en-US': 'Reference Element',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '触发 Popover 显示的元素内容',
            'en-US': 'Reference Element',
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
          name: 'onSelect',
          description: {
            type: 'i18n',
            'zh-CN': '点击选项时触发',
            'en-US': 'Emitted when an action is clicked',
          },
          template:
            "onSelect(extParams) {\n  // Emitted when an action is clicked\n  console.log('onSelect', extParams)\n}",
        },
        {
          name: 'onOpen',
          description: {
            type: 'i18n',
            'zh-CN': '打开菜单时触发',
            'en-US': 'Emitted when opening Popover',
          },
          template:
            "onOpen(extParams) {\n  // Emitted when opening Popover\n  console.log('onOpen', extParams)\n}",
        },
        {
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': '关闭菜单时触发',
            'en-US': 'Emitted when closing Popover',
          },
          template:
            "onClose(extParams) {\n  // Emitted when closing Popover\n  console.log('onClose', extParams)\n}",
        },
        {
          name: 'onOpened',
          description: {
            type: 'i18n',
            'zh-CN': '打开菜单且动画结束后触发',
            'en-US': 'Emitted when Popover is opened',
          },
          template:
            "onOpened(extParams) {\n  // Emitted when Popover is opened\n  console.log('onOpened', extParams)\n}",
        },
        {
          name: 'onClosed',
          description: {
            type: 'i18n',
            'zh-CN': '关闭菜单且动画结束后触发',
            'en-US': 'Emitted when Popover is closed',
          },
          template:
            "onClosed(extParams) {\n  // Emitted when Popover is closed\n  console.log('onClosed', extParams)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
      noPlaceholder: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '气泡弹出框',
        'en-US': 'Popover',
      },
      screenshot: './screenshots/popover.webp',
      schema: {
        componentName: 'VanPopover',
        props: {
          reference: {
            type: 'JSSlot',
            value: [
              {
                componentName: 'VanButton',
                props: {},
                children: '气泡弹出框',
              },
            ],
          },
          actions: [
            {
              text: '选项一',
            },
            {
              text: '选项二',
            },
          ],
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
