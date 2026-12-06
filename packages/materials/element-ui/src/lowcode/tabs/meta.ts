import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (tabs); see https://element.eleme.cn/#/zh-CN/component/tabs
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/tabs',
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
            'zh-CN': '绑定值，选中选项卡的 name',
            'en-US': 'binding value, name of the selected tab',
          },
        },
        setter: 'StringSetter',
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
            'zh-CN': '切换标签之前的钩子',
            'en-US': 'beforeLeave',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '切换标签之前的钩子，若返回 false 或者返回 Promise 且被 reject，则阻止切换。',
            'en-US':
              'hook function before switching tab. If false is returned or a Promise is returned and then is rejected, switching will be prevented',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onTab-click',
          description: {
            type: 'i18n',
            'zh-CN': 'tab 被选中时触发',
            'en-US': 'triggers when a tab is clicked',
          },
          template:
            "onTabClick(extParams) {\n  // triggers when a tab is clicked\n  console.log('onTabClick', extParams)\n}",
        },
        {
          name: 'onTab-remove',
          description: {
            type: 'i18n',
            'zh-CN': '点击 tab 移除按钮后触发',
            'en-US': 'triggers when tab-remove button is clicked',
          },
          template:
            "onTabRemove(extParams) {\n  // triggers when tab-remove button is clicked\n  console.log('onTabRemove', extParams)\n}",
        },
        {
          name: 'onTab-add',
          description: {
            type: 'i18n',
            'zh-CN': '点击 tabs 的新增按钮后触发',
            'en-US': 'triggers when tab-add button is clicked',
          },
          template:
            "onTabAdd(extParams) {\n  // triggers when tab-add button is clicked\n  console.log('onTabAdd', extParams)\n}",
        },
        {
          name: 'onEdit',
          description: {
            type: 'i18n',
            'zh-CN': '点击 tabs 的新增按钮或 tab 被关闭后触发',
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
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'ElTabs',
        props: {
          value: 'first',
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
