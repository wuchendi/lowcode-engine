import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (layout); see https://antdv.com/components/layout-cn
const meta = {
  componentName: 'ALayoutSider',
  title: {
    type: 'i18n',
    'zh-CN': '布局 LayoutSider',
    'en-US': 'Layout LayoutSider',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '布局',
    'en-US': 'Layout',
  },
  docUrl: 'https://antdv.com/components/layout-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'breakpoint',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '触发响应式布局的断点',
            'en-US': 'breakpoint',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '触发响应式布局的断点',
            'en-US': 'breakpoints of the responsive layout',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'xs',
                value: 'xs',
              },
              {
                title: 'sm',
                value: 'sm',
              },
              {
                title: 'md',
                value: 'md',
              },
              {
                title: 'lg',
                value: 'lg',
              },
              {
                title: 'xl',
                value: 'xl',
              },
              {
                title: 'xxl',
                value: 'xxl',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'v-model:collapsed',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前收起状态',
            'en-US': 'v-model:collapsed',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前收起状态',
            'en-US': 'to set the current status',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'collapsedWidth',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '收缩宽度',
            'en-US': 'collapsedWidth',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '收缩宽度，设置为 0 会出现特殊 trigger',
            'en-US':
              'width of the collapsed sidebar, by setting to 0 a special trigger will appear',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 80,
      },
      {
        name: 'collapsible',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否可收起',
            'en-US': 'Whether can be collapsed',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否可收起',
            'en-US': 'whether can be collapsed',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'defaultCollapsed',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否默认收起',
            'en-US': 'defaultCollapsed',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否默认收起',
            'en-US': 'to set the initial status',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'reverseArrow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '翻转折叠提示箭头的方向',
            'en-US': 'Reverse direction of arrow',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '翻转折叠提示箭头的方向，当 Sider 在右边时可以使用',
            'en-US':
              'reverse direction of arrow, for a sider that expands from the right',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
            'en-US': 'color theme of the sidebar',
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
        defaultValue: 'dark',
      },
      {
        name: 'trigger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义 trigger',
            'en-US': 'Specify the customized trigger',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 trigger，设置为 null 时隐藏 trigger',
            'en-US':
              'specify the customized trigger, set to null to hide the trigger',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'width',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '宽度',
            'en-US': 'Width of the sidebar',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '宽度',
            'en-US': 'width of the sidebar',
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
        defaultValue: '200',
      },
      {
        name: 'zeroWidthTriggerStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'zeroWidthTriggerStyle',
            'en-US': 'zeroWidthTriggerStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定当 collapsedWidth 为 0 时出现的特殊 trigger 的样式',
            'en-US':
              'to customize the styles of the special trigger that appears when collapsedWidth is 0',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onBreakpoint',
          description: {
            type: 'i18n',
            'zh-CN': '触发响应式布局断点时的回调',
            'en-US': 'the callback function, executed when breakpoints changed',
          },
          template:
            "onBreakpoint(extParams) {\n  // the callback function, executed when breakpoints changed\n  console.log('onBreakpoint', extParams)\n}",
        },
        {
          name: 'onCollapse',
          description: {
            type: 'i18n',
            'zh-CN':
              '展开-收起时的回调函数，有点击 trigger 以及响应式反馈两种方式可以触发',
            'en-US':
              'the callback function, executed by clicking the trigger or activating the responsive layout',
          },
          template:
            "onCollapse(extParams) {\n  // the callback function, executed by clicking the trigger or activating the responsive layout\n  console.log('onCollapse', extParams)\n}",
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
        'zh-CN': '布局 LayoutSider',
        'en-US': 'Layout LayoutSider',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'ALayoutSider',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
