import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (tabs); see https://1x.antdv.com/components/tabs-cn/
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
  docUrl: 'https://1x.antdv.com/components/tabs-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'v-model',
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
            'zh-CN': '是否使用动画切换 Tabs，在 tabPosition=top|bottom 时有效',
            'en-US':
              'Whether to change tabs with animation. Only works while tabPosition="top"\\|"bottom"',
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
            'en-US': "Initial active TabPane's key, if activeKey is not set.",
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
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '大小',
            'en-US': 'Preset tab bar size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '大小，提供 large default 和 small 三种大小',
            'en-US': 'preset tab bar size',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'default',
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
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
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
        setter: 'JsonSetter',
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
          name: 'onNextClick',
          description: {
            type: 'i18n',
            'zh-CN': 'next 按钮被点击的回调',
            'en-US': 'Callback executed when next button is clicked',
          },
          template:
            "onNextClick(extParams) {\n  // Callback executed when next button is clicked\n  console.log('onNextClick', extParams)\n}",
        },
        {
          name: 'onPrevClick',
          description: {
            type: 'i18n',
            'zh-CN': 'prev 按钮被点击的回调',
            'en-US': 'Callback executed when prev button is clicked',
          },
          template:
            "onPrevClick(extParams) {\n  // Callback executed when prev button is clicked\n  console.log('onPrevClick', extParams)\n}",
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
            componentName: 'ATabsTabPane',
            props: {
              tab: '标签一',
              key: '1',
            },
            children: '内容一',
          },
          {
            componentName: 'ATabsTabPane',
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
