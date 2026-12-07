import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (menu); see https://ant.design/components/menu-cn
const meta = {
  componentName: 'Menu',
  title: {
    type: 'i18n',
    'zh-CN': '导航菜单',
    'en-US': 'Menu',
  },
  description: {
    type: 'i18n',
    'zh-CN': '为页面和功能提供导航的菜单列表。',
    'en-US': 'A versatile menu for navigation.',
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
  docUrl: 'https://ant.design/components/menu-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'defaultOpenKeys',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'defaultOpenKeys',
            'en-US': 'defaultOpenKeys',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '初始展开的 SubMenu 菜单项 key 数组',
            'en-US': 'Array with the keys of default opened sub menus',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'StringSetter',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'defaultSelectedKeys',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'defaultSelectedKeys',
            'en-US': 'defaultSelectedKeys',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '初始选中的菜单项 key 数组',
            'en-US': 'Array with the keys of default selected menu items',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'StringSetter',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'expandIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义展开图标',
            'en-US': 'expandIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义展开图标',
            'en-US': 'custom expand icon of submenu',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd',
              component: 'Icon',
              nameProp: 'type',
            },
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
          {
            componentName: 'JsonSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'forceSubMenuRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'forceSubMenuRender',
            'en-US': 'forceSubMenuRender',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '在子菜单展示之前就渲染进 DOM',
            'en-US': 'Render submenu into DOM before it becomes visible',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'inlineCollapsed',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'inlineCollapsed',
            'en-US': 'inlineCollapsed',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'inline 时菜单是否收起状态',
            'en-US': 'Specifies the collapsed status when menu is inline mode',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'inlineIndent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'inlineIndent',
            'en-US': 'Indent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'inline 模式的菜单缩进宽度',
            'en-US': 'Indent (in pixels) of inline menu items on each level',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 24,
      },
      {
        name: 'items',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '菜单内容',
            'en-US': 'Menu item content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '菜单内容',
            'en-US': 'Menu item content',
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
                    '() => ({"key":Math.random().toString(36).slice(2, 8),"label":"菜单项"})',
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
                        name: 'label',
                        title: {
                          type: 'i18n',
                          'zh-CN': '文本',
                          'en-US': 'Label',
                        },
                        setter: [
                          {
                            componentName: 'StringSetter',
                          },
                          {
                            componentName: 'SlotSetter',
                            initialValue: {
                              type: 'JSSlot',
                              value: [],
                            },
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
                              library: 'antd',
                              component: 'Icon',
                              nameProp: 'type',
                            },
                          },
                          {
                            componentName: 'SlotSetter',
                            initialValue: {
                              type: 'JSSlot',
                              value: [],
                            },
                          },
                        ],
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
                      {
                        name: 'danger',
                        title: {
                          type: 'i18n',
                          'zh-CN': '错误状态',
                          'en-US': 'Danger',
                        },
                        setter: 'BoolSetter',
                      },
                      {
                        name: 'title',
                        title: {
                          type: 'i18n',
                          'zh-CN': '悬浮标题',
                          'en-US': 'Tooltip',
                        },
                        setter: 'StringSetter',
                      },
                      {
                        name: 'type',
                        title: {
                          type: 'i18n',
                          'zh-CN': '类型',
                          'en-US': 'Type',
                        },
                        setter: {
                          componentName: 'RadioGroupSetter',
                          props: {
                            options: [
                              {
                                title: 'group',
                                value: 'group',
                              },
                              {
                                title: 'divider',
                                value: 'divider',
                              },
                            ],
                          },
                        },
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
        name: 'mode',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '菜单类型',
            'en-US': 'Type of menu',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '菜单类型，现在支持垂直、水平、和内嵌模式三种',
            'en-US': 'Type of menu',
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
              {
                title: 'inline',
                value: 'inline',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'vertical',
      },
      {
        name: 'multiple',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否允许多选',
            'en-US': 'multiple',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否允许多选',
            'en-US': 'Allows selection of multiple items',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'openKeys',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'openKeys',
            'en-US': 'openKeys',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前展开的 SubMenu 菜单项 key 数组',
            'en-US': 'Array with the keys of currently opened sub-menus',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'StringSetter',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'overflowedIndicator',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'overflowedIndicator',
            'en-US': 'overflowedIndicator',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '用于自定义 Menu 水平空间不足时的省略收缩的图标',
            'en-US':
              'Customized the ellipsis icon when menu is collapsed horizontally',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd',
              component: 'Icon',
              nameProp: 'type',
            },
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'selectable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否允许选中',
            'en-US': 'Allows selecting menu items',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否允许选中',
            'en-US': 'Allows selecting menu items',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'selectedKeys',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'selectedKeys',
            'en-US': 'selectedKeys',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前选中的菜单项 key 数组',
            'en-US': 'Array with the keys of currently selected menu items',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'StringSetter',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'subMenuCloseDelay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '用户鼠标离开子菜单后关闭延时',
            'en-US': 'subMenuCloseDelay',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '用户鼠标离开子菜单后关闭延时，单位：秒',
            'en-US':
              'Delay time to hide submenu when mouse leaves (in seconds)',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0.1,
      },
      {
        name: 'subMenuOpenDelay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '用户鼠标进入子菜单后开启延时',
            'en-US': 'subMenuOpenDelay',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '用户鼠标进入子菜单后开启延时，单位：秒',
            'en-US':
              'Delay time to show submenu when mouse enters, (in seconds)',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'tooltip',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tooltip',
            'en-US': 'tooltip',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '配置 inline 折叠时的 MenuItem 悬浮提示，设为 false 可关闭',
            'en-US':
              'Config tooltip props for menu items in inline collapsed mode. Set to false to disable.',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'theme',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '主题颜色',
            'en-US': 'theme',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '主题颜色',
            'en-US': 'Color theme of the menu',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'light',
                value: 'light',
              },
              {
                title: 'dark',
                value: 'dark',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'light',
      },
      {
        name: 'triggerSubMenuAction',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'triggerSubMenuAction',
            'en-US': 'triggerSubMenuAction',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'SubMenu 展开/关闭的触发行为',
            'en-US': 'Which action can trigger submenu open/close',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'hover',
                value: 'hover',
              },
              {
                title: 'click',
                value: 'click',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'hover',
      },
      {
        name: 'popupRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义子菜单的弹出框',
            'en-US': 'popupRender',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义子菜单的弹出框',
            'en-US': 'Custom popup renderer for submenu',
          },
        },
        setter: [
          {
            componentName: 'JsonSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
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
          name: 'onClick',
          description: {
            type: 'i18n',
            'zh-CN': '点击 MenuItem 调用此函数',
            'en-US': 'Called when a menu item is clicked',
          },
          template:
            "onClick(...args) {\n  // Called when a menu item is clicked\n  console.log('onClick', ...args)\n}",
        },
        {
          name: 'onDeselect',
          description: {
            type: 'i18n',
            'zh-CN': '取消选中时调用，仅在 multiple 生效',
            'en-US':
              'Called when a menu item is deselected (multiple mode only)',
          },
          template:
            "onDeselect(...args) {\n  // Called when a menu item is deselected (multiple mode only)\n  console.log('onDeselect', ...args)\n}",
        },
        {
          name: 'onOpenChange',
          description: {
            type: 'i18n',
            'zh-CN': 'SubMenu 展开/关闭的回调',
            'en-US': 'Called when sub-menus are opened or closed',
          },
          template:
            "onOpenChange(...args) {\n  // Called when sub-menus are opened or closed\n  console.log('onOpenChange', ...args)\n}",
        },
        {
          name: 'onSelect',
          description: {
            type: 'i18n',
            'zh-CN': '被选中时调用',
            'en-US': 'Called when a menu item is selected',
          },
          template:
            "onSelect(...args) {\n  // Called when a menu item is selected\n  console.log('onSelect', ...args)\n}",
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
        'zh-CN': '导航菜单',
        'en-US': 'Menu',
      },
      screenshot: './screenshots/menu.webp',
      schema: {
        componentName: 'Menu',
        props: {
          mode: 'horizontal',
          items: [
            {
              key: '1',
              label: '菜单一',
            },
            {
              key: '2',
              label: '菜单二',
            },
          ],
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
