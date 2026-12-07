import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (popover); see https://vant-ui.github.io/vant/#/zh-CN/popover
const meta = {
  componentName: 'VanPopover',
  title: {
    type: 'i18n',
    'zh-CN': '气泡弹出框',
    'en-US': 'Popover',
  },
  description: {
    type: 'i18n',
    'zh-CN': '弹出式的气泡菜单。',
    'en-US': 'Used to display some content on top of another.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/popover',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model:show',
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
                        name: 'color',
                        title: {
                          type: 'i18n',
                          'zh-CN': '颜色',
                          'en-US': 'Color',
                        },
                        setter: 'ColorSetter',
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
        name: 'actionsDirection',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选项列表的排列方向',
            'en-US': 'Direction of actions',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选项列表的排列方向，可选值为 horizontal',
            'en-US': 'Direction of actions, can be set to horizontal',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'vertical',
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
            'en-US': 'Theme',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '主题风格，可选值为 dark',
            'en-US': 'Theme, can be set to dark',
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
            'en-US': 'Trigger mode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '触发方式，可选值为 manual',
            'en-US': 'Trigger mode, can be set to manual',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'click',
      },
      {
        name: 'duration',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '动画时长',
            'en-US': 'Transition duration',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '动画时长，单位秒，设置为 0 可以禁用动画',
            'en-US': 'Transition duration, unit second',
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
        name: 'overlayClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义遮罩层类名',
            'en-US': 'Custom overlay class',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义遮罩层类名',
            'en-US': 'Custom overlay class',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'overlayStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义遮罩层样式',
            'en-US': 'Custom overlay style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义遮罩层样式',
            'en-US': 'Custom overlay style',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'showArrow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示小箭头',
            'en-US': 'Whether to show arrow',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示小箭头',
            'en-US': 'Whether to show arrow',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
        name: 'closeOnClickOverlay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在点击遮罩层后关闭菜单',
            'en-US': 'closeOnClickOverlay',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在点击遮罩层后关闭菜单',
            'en-US': 'Whether to close when clicking overlay',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
            'en-US': 'Specifies a target element where Popover will be mounted',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'body',
      },
      {
        name: 'iconPrefix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标类名前缀',
            'en-US': 'Icon className prefix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标类名前缀，等同于 Icon 组件的 class-prefix 属性',
            'en-US': 'Icon className prefix',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'van-icon',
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
      {
        name: 'action',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义选项内容',
            'en-US': 'action',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义选项内容',
            'en-US': 'Custom the content of option',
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
        {
          name: 'onClickOverlay',
          description: {
            type: 'i18n',
            'zh-CN': '点击遮罩层时触发',
            'en-US': 'Emitted when overlay is clicked',
          },
          template:
            "onClickOverlay(extParams) {\n  // Emitted when overlay is clicked\n  console.log('onClickOverlay', extParams)\n}",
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
