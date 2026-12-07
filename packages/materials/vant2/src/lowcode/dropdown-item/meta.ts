import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (dropdown-menu); see https://vant-ui.github.io/vant/v2/#/zh-CN/dropdown-menu
const meta = {
  componentName: 'VanDropdownItem',
  title: {
    type: 'i18n',
    'zh-CN': '下拉菜单 DropdownItem',
    'en-US': 'DropdownMenu DropdownItem',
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
  docUrl: 'https://vant-ui.github.io/vant/v2/#/zh-CN/dropdown-menu',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前选中项对应的 value',
            'en-US': 'value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前选中项对应的 value，可以通过v-model双向绑定',
            'en-US': 'Value of current option，can use v-model',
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
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '菜单项标题',
            'en-US': 'Item title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '菜单项标题',
            'en-US': 'Item title',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'options',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选项数组',
            'en-US': 'Options',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选项数组',
            'en-US': 'Options',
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
                    '() => ({"text":"选项","value":Math.random().toString(36).slice(2, 8)})',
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
                        name: 'value',
                        title: {
                          type: 'i18n',
                          'zh-CN': '值',
                          'en-US': 'Value',
                        },
                        setter: [
                          {
                            componentName: 'StringSetter',
                          },
                          {
                            componentName: 'NumberSetter',
                          },
                        ],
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
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用菜单',
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用菜单',
            'en-US': 'Whether to disable dropdown item',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'lazyRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'lazyRender',
            'en-US': 'lazyRender',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在首次展开时才渲染菜单内容',
            'en-US': 'Whether to lazy render util opened',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'titleClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标题额外类名',
            'en-US': 'Title class',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题额外类名',
            'en-US': 'Title class',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
            'en-US': 'Return the mount node for menu',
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
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '点击选项导致 value 变化时触发',
            'en-US': 'Emitted select option and value changed',
          },
          template:
            "onChange(extParams) {\n  // Emitted select option and value changed\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onOpen',
          description: {
            type: 'i18n',
            'zh-CN': '打开菜单栏时触发',
            'en-US': 'Emitted when opening menu',
          },
          template:
            "onOpen(extParams) {\n  // Emitted when opening menu\n  console.log('onOpen', extParams)\n}",
        },
        {
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': '关闭菜单栏时触发',
            'en-US': 'Emitted when closing menu',
          },
          template:
            "onClose(extParams) {\n  // Emitted when closing menu\n  console.log('onClose', extParams)\n}",
        },
        {
          name: 'onOpened',
          description: {
            type: 'i18n',
            'zh-CN': '打开菜单栏且动画结束后触发',
            'en-US': 'Emitted when menu is opened',
          },
          template:
            "onOpened(extParams) {\n  // Emitted when menu is opened\n  console.log('onOpened', extParams)\n}",
        },
        {
          name: 'onClosed',
          description: {
            type: 'i18n',
            'zh-CN': '关闭菜单栏且动画结束后触发',
            'en-US': 'Emitted when menu is closed',
          },
          template:
            "onClosed(extParams) {\n  // Emitted when menu is closed\n  console.log('onClosed', extParams)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
      nestingRule: {
        parentWhitelist: ['VanDropdownMenu'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '下拉菜单 DropdownItem',
        'en-US': 'DropdownMenu DropdownItem',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'VanDropdownItem',
        props: {},
        children: '下拉菜单',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
