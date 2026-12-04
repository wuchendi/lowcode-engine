import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (tabs); see https://ant.design/components/tabs-cn
const meta = {
  componentName: 'Tabs',
  title: '标签页',
  group: 'Ant Design 组件',
  category: '导航',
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
            'en-US': 'activeKey',
          },
          tip: '当前激活 tab 面板的 key',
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
            'en-US': 'addIcon',
          },
          tip: '自定义添加按钮，设置 type="editable-card" 时有效',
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
          tip: '是否使用动画切换 Tabs',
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
            'en-US': 'centered',
          },
          tip: '标签居中展示',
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
            'en-US': 'defaultActiveKey',
          },
          tip: '初始化选中面板的 key，如果没有设置 activeKey',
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
          tip: '是否隐藏加号图标，在 type="editable-card" 时有效',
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
          tip: '自定义指示条的长度和对齐方式',
        },
        setter: [
          {
            componentName: 'RadioGroupSetter',
            props: {
              options: [
                {
                  title: 'start',
                  value: 'start',
                },
                {
                  title: 'center',
                  value: 'center',
                },
                {
                  title: 'end',
                  value: 'end',
                },
              ],
            },
          },
          {
            componentName: 'NumberSetter',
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
        name: 'items',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '配置选项卡内容',
            'en-US': 'items',
          },
          tip: '配置选项卡内容',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'more',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义折叠菜单属性',
            'en-US': 'more',
          },
          tip: '自定义折叠菜单属性',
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
          tip: '自定义删除按钮，设置 type="editable-card" 时有效',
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
        supportVariable: true,
      },
      {
        name: 'renderTabBar',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '替换 TabBar',
            'en-US': 'renderTabBar',
          },
          tip: '替换 TabBar，用于二次封装标签头',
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
            'en-US': 'size',
          },
          tip: '大小，提供 large medium 和 small 三种大小',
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
          tip: 'tab bar 上额外的元素',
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
            'en-US': 'tabBarGutter',
          },
          tip: 'tabs 之间的间隙',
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
            'en-US': 'tabBarStyle',
          },
          tip: 'tab bar 的样式对象',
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
            'en-US': 'tabPlacement',
          },
          tip: '页签位置，可选值有 top end bottom start',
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
          tip: '被隐藏时是否销毁 DOM 结构',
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
            'en-US': 'type',
          },
          tip: '页签的基本样式，可选 line、card editable-card 类型',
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
          description: '切换面板的回调',
          template:
            "onChange(...args) {\n  // 切换面板的回调\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onEdit',
          description: '新增和删除页签的回调，在 type="editable-card" 时有效',
          template:
            'onEdit(...args) {\n  // 新增和删除页签的回调，在 type="editable-card" 时有效\n  console.log(\'onEdit\', ...args)\n}',
        },
        {
          name: 'onTabClick',
          description: 'tab 被点击的回调',
          template:
            "onTabClick(...args) {\n  // tab 被点击的回调\n  console.log('onTabClick', ...args)\n}",
        },
        {
          name: 'onTabScroll',
          description: 'tab 滚动时触发',
          template:
            "onTabScroll(...args) {\n  // tab 滚动时触发\n  console.log('onTabScroll', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '标签页',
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
