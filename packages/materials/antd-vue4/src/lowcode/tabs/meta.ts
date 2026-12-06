import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (tabs); see https://antdv.com/components/tabs-cn
const meta = {
  componentName: 'ATabs',
  title: {
    type: 'i18n',
    'zh-CN': '标签页',
    'en-US': 'Tabs',
  },
  description: {
    type: 'i18n',
    'zh-CN': '选项卡切换组件。',
    'en-US': 'Tabs make it easy to switch between different views.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data Display',
  },
  docUrl: 'https://antdv.com/components/tabs-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model:activeKey',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'v-model:activeKey',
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
        name: 'animated',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否使用动画切换 Tabs',
            'en-US': 'animated',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否使用动画切换 Tabs，在 tabPosition="top" | "bottom" 时有效',
            'en-US':
              'Whether to change tabs with animation. Only works while tabPosition="top" | "bottom"',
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
            'en-US': 'centered',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标签居中展示',
            'en-US': 'centered',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'destroyInactiveTabPane',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'destroyInactiveTabPane',
            'en-US': 'destroyInactiveTabPane',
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
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '大小',
            'en-US': 'Preset tab bar size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '大小，提供 large middle 和 small 三种大小',
            'en-US': 'preset tab bar size',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'middle',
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
        name: 'tabPosition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '页签位置',
            'en-US': 'Position of tabs',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '页签位置，可选值有 top right bottom left',
            'en-US': 'Position of tabs',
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
                title: 'right',
                value: 'right',
              },
              {
                title: 'bottom',
                value: 'bottom',
              },
              {
                title: 'left',
                value: 'left',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'top',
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
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'line',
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
            'zh-CN': '自定义添加按钮',
            'en-US': 'Customize add icon',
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
        name: 'leftExtra',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'leftExtra',
            'en-US': 'leftExtra',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'tab bar 上左侧额外的元素',
            'en-US': 'Extra content in tab bar left',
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
        name: 'moreIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义折叠 icon',
            'en-US': 'moreIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义折叠 icon',
            'en-US': 'The custom icon of ellipsis',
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
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
      },
      {
        name: 'rightExtra',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'rightExtra',
            'en-US': 'rightExtra',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'tab bar 上右侧额外的元素',
            'en-US': 'Extra content in tab bar right',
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
            'zh-CN': '切换面板的回调',
            'en-US': 'Callback executed when active tab is changed',
          },
          template:
            "onChange(extParams) {\n  // Callback executed when active tab is changed\n  console.log('onChange', extParams)\n}",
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
            'onEdit(extParams) {\n  // Callback executed when tab is added or removed. Only works while type="editable-card"\n  console.log(\'onEdit\', extParams)\n}',
        },
        {
          name: 'onTabClick',
          description: {
            type: 'i18n',
            'zh-CN': 'tab 被点击的回调',
            'en-US': 'Callback executed when tab is clicked',
          },
          template:
            "onTabClick(extParams) {\n  // Callback executed when tab is clicked\n  console.log('onTabClick', extParams)\n}",
        },
        {
          name: 'onTabScroll',
          description: {
            type: 'i18n',
            'zh-CN': '滚动 TabBar 时触发',
            'en-US': 'tabScroll',
          },
          template:
            "onTabScroll(extParams) {\n  // tabScroll\n  console.log('onTabScroll', extParams)\n}",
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
        'zh-CN': '标签页',
        'en-US': 'Tabs',
      },
      screenshot: './screenshots/tabs.webp',
      schema: {
        componentName: 'ATabs',
        children: [
          {
            componentName: 'ATabPane',
            props: {
              tab: '标签一',
              key: '1',
            },
            children: '内容一',
          },
          {
            componentName: 'ATabPane',
            props: {
              tab: '标签二',
              key: '2',
            },
            children: '内容二',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
