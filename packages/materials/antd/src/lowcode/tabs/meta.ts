import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (tabs); see https://ant.design/components/tabs-cn
const meta = {
  componentName: 'Tabs',
  title: {
    type: 'i18n',
    'zh-CN': '标签页',
    'en-US': 'Tabs',
  },
  description: {
    type: 'i18n',
    'zh-CN': '选项卡切换组件。',
    'en-US': 'Tabs make it easy to explore and switch between different views.',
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
  docUrl: 'https://ant.design/components/tabs-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'activeKey',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'activeKey',
            'en-US': "Current TabPane's key",
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前激活 tab 面板的 key',
            'en-US': "Current TabPane's key",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'addIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义添加按钮',
            'en-US': 'Customize add icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义添加按钮，设置 type="editable-card" 时有效',
            'en-US': 'Customize add icon, only works with type="editable-card"',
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
        name: 'animated',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否使用动画切换 Tabs',
            'en-US': 'animated',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否使用动画切换 Tabs',
            'en-US': 'Whether to change tabs with animation.',
          },
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'centered',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标签居中展示',
            'en-US': 'Centers tabs',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标签居中展示',
            'en-US': 'Centers tabs',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'defaultActiveKey',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '初始化选中面板的 key',
            'en-US': "Initial active TabPane's key",
          },
          tip: {
            type: 'i18n',
            'zh-CN': '初始化选中面板的 key，如果没有设置 activeKey',
            'en-US': "Initial active TabPane's key, if activeKey is not set",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'hideAdd',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否隐藏加号图标',
            'en-US': 'hideAdd',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否隐藏加号图标，在 type="editable-card" 时有效',
            'en-US':
              'Hide plus icon or not. Only works while type="editable-card"',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'indicator',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义指示条的长度和对齐方式',
            'en-US': 'indicator',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义指示条的长度和对齐方式',
            'en-US': 'Customize size and align of indicator',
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
            'zh-CN': '配置选项卡内容',
            'en-US': 'Configure tab content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '配置选项卡内容',
            'en-US': 'Configure tab content',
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
                    '() => ({"key":Math.random().toString(36).slice(2, 8),"label":"标签","children":"内容"})',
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
                        name: 'children',
                        title: {
                          type: 'i18n',
                          'zh-CN': '内容',
                          'en-US': 'Content',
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
                        name: 'closable',
                        title: {
                          type: 'i18n',
                          'zh-CN': '是否可关闭',
                          'en-US': 'Closable',
                        },
                        setter: 'BoolSetter',
                      },
                      {
                        name: 'forceRender',
                        title: {
                          type: 'i18n',
                          'zh-CN': '强制渲染',
                          'en-US': 'Force render',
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
        name: 'more',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义折叠菜单属性',
            'en-US': 'Customize the collapse menu',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义折叠菜单属性',
            'en-US': 'Customize the collapse menu',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'removeIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义删除按钮',
            'en-US': 'removeIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义删除按钮，设置 type="editable-card" 时有效',
            'en-US':
              'The custom icon of remove, only works with type="editable-card"',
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
        name: 'renderTabBar',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '替换 TabBar',
            'en-US': 'Replace the TabBar',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '替换 TabBar，用于二次封装标签头',
            'en-US': 'Replace the TabBar',
          },
        },
        setter: [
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
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '大小',
            'en-US': 'Preset tab bar size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '大小，提供 large medium 和 small 三种大小',
            'en-US': 'Preset tab bar size',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'large',
                value: 'large',
              },
              {
                title: 'medium',
                value: 'medium',
              },
              {
                title: 'small',
                value: 'small',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'medium',
      },
      {
        name: 'tabBarExtraContent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tab bar 上额外的元素',
            'en-US': 'tabBarExtraContent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'tab bar 上额外的元素',
            'en-US': 'Extra content in tab bar',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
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
      {
        name: 'tabBarGutter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tabs 之间的间隙',
            'en-US': 'The gap between tabs',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'tabs 之间的间隙',
            'en-US': 'The gap between tabs',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'tabBarStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tab bar 的样式对象',
            'en-US': 'Tab bar style object',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'tab bar 的样式对象',
            'en-US': 'Tab bar style object',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'tabPlacement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '页签位置',
            'en-US': 'Placement of tabs',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '页签位置，可选值有 top end bottom start',
            'en-US': 'Placement of tabs',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'top',
                value: 'top',
              },
              {
                title: 'end',
                value: 'end',
              },
              {
                title: 'bottom',
                value: 'bottom',
              },
              {
                title: 'start',
                value: 'start',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'top',
      },
      {
        name: 'destroyOnHidden',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'destroyOnHidden',
            'en-US': 'destroyOnHidden',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '被隐藏时是否销毁 DOM 结构',
            'en-US': 'Whether destroy inactive TabPane when change tab',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '页签的基本样式',
            'en-US': 'Basic style of tabs',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '页签的基本样式，可选 line、card editable-card 类型',
            'en-US': 'Basic style of tabs',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'line',
                value: 'line',
              },
              {
                title: 'card',
                value: 'card',
              },
              {
                title: 'editable-card',
                value: 'editable-card',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'line',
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
            'zh-CN': '切换面板的回调',
            'en-US': 'Callback executed when active tab is changed',
          },
          template:
            "onChange(...args) {\n  // Callback executed when active tab is changed\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onEdit',
          description: {
            type: 'i18n',
            'zh-CN': '新增和删除页签的回调，在 type="editable-card" 时有效',
            'en-US':
              'Callback executed when tab is added or removed. Only works while type="editable-card"',
          },
          template:
            'onEdit(...args) {\n  // Callback executed when tab is added or removed. Only works while type="editable-card"\n  console.log(\'onEdit\', ...args)\n}',
        },
        {
          name: 'onTabClick',
          description: {
            type: 'i18n',
            'zh-CN': 'tab 被点击的回调',
            'en-US': 'Callback executed when tab is clicked',
          },
          template:
            "onTabClick(...args) {\n  // Callback executed when tab is clicked\n  console.log('onTabClick', ...args)\n}",
        },
        {
          name: 'onTabScroll',
          description: {
            type: 'i18n',
            'zh-CN': 'tab 滚动时触发',
            'en-US': 'Trigger when tab scroll',
          },
          template:
            "onTabScroll(...args) {\n  // Trigger when tab scroll\n  console.log('onTabScroll', ...args)\n}",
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
        'zh-CN': '标签页',
        'en-US': 'Tabs',
      },
      screenshot: './screenshots/tabs.webp',
      schema: {
        componentName: 'Tabs',
        props: {
          items: [
            {
              key: '1',
              label: '标签一',
              children: '内容一',
            },
            {
              key: '2',
              label: '标签二',
              children: '内容二',
            },
          ],
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
