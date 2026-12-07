import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (tabs); see https://element-plus.org/zh-CN/component/tabs.html
const meta = {
  componentName: 'ElTabs',
  title: {
    type: 'i18n',
    'zh-CN': '标签页',
    'en-US': 'Tabs',
  },
  description: {
    type: 'i18n',
    'zh-CN': '分隔内容上有关联但属于不同类别的数据集合。',
    'en-US':
      'Divide data collections which are related yet belong to different types.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '导航组件',
    'en-US': 'Navigation',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/tabs.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '绑定值',
            'en-US': 'Binding value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '绑定值，选中选项卡的 name，默认值是第一个 tab 的 name',
            'en-US':
              'binding value, name of the selected tab, the default value is the name of first tab',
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
        name: 'defaultValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'defaultValue',
            'en-US': 'defaultValue',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '在初始渲染时处于激活状态的标签的值。（避免初始化时变动）',
            'en-US':
              'The value of the tab that should be active when initially rendered. (avoid initial transition)',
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
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '风格类型',
            'en-US': 'Type of Tab',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '风格类型',
            'en-US': 'type of Tab',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'card',
                value: 'card',
              },
              {
                title: 'border-card',
                value: 'border-card',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'closable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标签是否可关闭',
            'en-US': 'Whether Tab is closable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标签是否可关闭',
            'en-US': 'whether Tab is closable',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'addable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标签是否可增加',
            'en-US': 'Whether Tab is addable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标签是否可增加',
            'en-US': 'whether Tab is addable',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'editable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标签是否同时可增加和关闭',
            'en-US': 'editable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标签是否同时可增加和关闭',
            'en-US': 'whether Tab is addable and closable',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'tabPosition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选项卡所在位置',
            'en-US': 'Position of tabs',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选项卡所在位置',
            'en-US': 'position of tabs',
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
        name: 'stretch',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标签的宽度是否自撑开',
            'en-US': 'stretch',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标签的宽度是否自撑开',
            'en-US': 'whether width of tab automatically fits its container',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'beforeLeave',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '切换标签之前的钩子函数',
            'en-US': 'beforeLeave',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '切换标签之前的钩子函数，若返回 false  或者返回被 reject 的 Promise，则阻止切换。',
            'en-US':
              'hook function before switching tab. If false is returned or a Promise is returned and then is rejected, switching will be prevented',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'tabindex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tabindex',
            'en-US': 'Tabs tabindex',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'tabs 的 tabindex',
            'en-US': 'tabs tabindex',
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
        defaultValue: '0',
      },
      {
        name: 'add-icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义添加按钮图标',
            'en-US': 'Customize add button icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义添加按钮图标',
            'en-US': 'customize add button icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element-plus',
              component: 'ElSvgIcon',
              nameProp: 'name',
              wrapper: 'ElIcon',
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
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onTabClick',
          description: {
            type: 'i18n',
            'zh-CN': 'tab 被选中时触发',
            'en-US': 'triggers when a tab is clicked',
          },
          template:
            "onTabClick(extParams) {\n  // triggers when a tab is clicked\n  console.log('onTabClick', extParams)\n}",
        },
        {
          name: 'onTabChange',
          description: {
            type: 'i18n',
            'zh-CN': 'activeName 改变时触发',
            'en-US': 'triggers when activeName is changed',
          },
          template:
            "onTabChange(extParams) {\n  // triggers when activeName is changed\n  console.log('onTabChange', extParams)\n}",
        },
        {
          name: 'onTabRemove',
          description: {
            type: 'i18n',
            'zh-CN': '点击 tab 移除按钮时触发',
            'en-US': 'triggers when tab-remove button is clicked',
          },
          template:
            "onTabRemove(extParams) {\n  // triggers when tab-remove button is clicked\n  console.log('onTabRemove', extParams)\n}",
        },
        {
          name: 'onTabAdd',
          description: {
            type: 'i18n',
            'zh-CN': '点击 tab 新增按钮时触发',
            'en-US': 'triggers when tab-add button is clicked',
          },
          template:
            "onTabAdd(extParams) {\n  // triggers when tab-add button is clicked\n  console.log('onTabAdd', extParams)\n}",
        },
        {
          name: 'onEdit',
          description: {
            type: 'i18n',
            'zh-CN': '点击 tab 的新增或移除按钮后触发',
            'en-US': 'triggers when tab-add button or tab-remove is clicked',
          },
          template:
            "onEdit(extParams) {\n  // triggers when tab-add button or tab-remove is clicked\n  console.log('onEdit', extParams)\n}",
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
        componentName: 'ElTabs',
        props: {
          modelValue: 'first',
        },
        children: [
          {
            componentName: 'ElTabPane',
            props: {
              label: '标签一',
              name: 'first',
            },
            children: '内容一',
          },
          {
            componentName: 'ElTabPane',
            props: {
              label: '标签二',
              name: 'second',
            },
            children: '内容二',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
