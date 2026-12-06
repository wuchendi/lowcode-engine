import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (menu); see https://antdv.com/components/menu-cn
const meta = {
  componentName: 'AMenu',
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
  docUrl: 'https://antdv.com/components/menu-cn',
  devMode: 'proCode',
  configure: {
    props: [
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
            'en-US': 'render submenu into DOM before it shows',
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
            'en-US': 'specifies the collapsed status when menu is inline mode',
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
            'en-US': 'inlineIndent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'inline 模式的菜单缩进宽度',
            'en-US': 'indent px of inline menu item on each level',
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
                              library: 'antd',
                              component: 'AIcon',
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
            'en-US': 'Type of the menu',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '菜单类型，现在支持垂直、水平、和内嵌模式三种',
            'en-US':
              'type of the menu; vertical, horizontal, and inline modes are supported',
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
            'en-US': 'Allow selection of multiple items',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'v-model:openKeys',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'v-model:openKeys',
            'en-US': 'v-model:openKeys',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前展开的 SubMenu 菜单项 key 数组',
            'en-US': 'array with the keys of currently opened sub menus',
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
              component: 'AIcon',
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
        name: 'selectable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否允许选中',
            'en-US': 'Allow selecting menu items',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否允许选中',
            'en-US': 'allow selecting menu items',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'v-model:selectedKeys',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'v-model:selectedKeys',
            'en-US': 'v-model:selectedKeys',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前选中的菜单项 key 数组',
            'en-US': 'array with the keys of currently selected menu items',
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
              'delay time to hide submenu when mouse leave, unit: second',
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
              'delay time to show submenu when mouse enter, unit: second',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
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
            'en-US': 'color theme of the menu',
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
            'en-US': 'Method of trigger submenu',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '修改 Menu 子菜单的触发方式',
            'en-US': 'method of trigger submenu',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'click',
                value: 'click',
              },
              {
                title: 'hover',
                value: 'hover',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'hover',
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
            'en-US': 'callback executed when a menu item is clicked',
          },
          template:
            "onClick(extParams) {\n  // callback executed when a menu item is clicked\n  console.log('onClick', extParams)\n}",
        },
        {
          name: 'onDeselect',
          description: {
            type: 'i18n',
            'zh-CN': '取消选中时调用，仅在 multiple 生效',
            'en-US':
              'callback executed when a menu item is deselected, only supported for multiple mode',
          },
          template:
            "onDeselect(extParams) {\n  // callback executed when a menu item is deselected, only supported for multiple mode\n  console.log('onDeselect', extParams)\n}",
        },
        {
          name: 'onOpenChange',
          description: {
            type: 'i18n',
            'zh-CN': 'SubMenu 展开/关闭的回调',
            'en-US': 'called when open/close sub menu',
          },
          template:
            "onOpenChange(extParams) {\n  // called when open/close sub menu\n  console.log('onOpenChange', extParams)\n}",
        },
        {
          name: 'onSelect',
          description: {
            type: 'i18n',
            'zh-CN': '被选中时调用',
            'en-US': 'callback executed when a menu item is selected',
          },
          template:
            "onSelect(extParams) {\n  // callback executed when a menu item is selected\n  console.log('onSelect', extParams)\n}",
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
        'zh-CN': '导航菜单',
        'en-US': 'Menu',
      },
      screenshot: './screenshots/menu.webp',
      schema: {
        componentName: 'AMenu',
        props: {
          mode: 'horizontal',
        },
        children: [
          {
            componentName: 'AMenuItem',
            props: {
              key: '1',
            },
            children: '菜单一',
          },
          {
            componentName: 'AMenuItem',
            props: {
              key: '2',
            },
            children: '菜单二',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
