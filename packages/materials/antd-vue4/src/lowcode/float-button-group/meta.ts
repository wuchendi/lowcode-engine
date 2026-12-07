import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (float-button); see https://antdv.com/components/float-button-cn
const meta = {
  componentName: 'AFloatButtonGroup',
  title: {
    type: 'i18n',
    'zh-CN': '悬浮按钮 FloatButtonGroup',
    'en-US': 'FloatButton FloatButtonGroup',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '其他',
    'en-US': 'Other',
  },
  docUrl: 'https://antdv.com/components/float-button-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'shape',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'shape',
            'en-US': 'Button shape of children',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置包含的 FloatButton 按钮形状',
            'en-US': 'Setting button shape of children',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'circle',
                value: 'circle',
              },
              {
                title: 'square',
                value: 'square',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'circle',
      },
      {
        name: 'trigger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '触发方式',
            'en-US': 'trigger',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '触发方式（有触发方式为菜单模式）',
            'en-US': 'Which action can trigger menu open/close',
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
      },
      {
        name: 'v-model:open',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '受控展开',
            'en-US': 'v-model:open',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '受控展开',
            'en-US': 'Whether the menu is visible or not',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onOpenChange',
          description: {
            type: 'i18n',
            'zh-CN': '展开收起时的回调',
            'en-US': 'Callback executed when active menu is changed',
          },
          template:
            "onOpenChange(extParams) {\n  // Callback executed when active menu is changed\n  console.log('onOpenChange', extParams)\n}",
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
        'zh-CN': '悬浮按钮 FloatButtonGroup',
        'en-US': 'FloatButton FloatButtonGroup',
      },
      screenshot: './screenshots/float-button-group.webp',
      schema: {
        componentName: 'AFloatButtonGroup',
        children: [
          {
            componentName: 'AFloatButton',
            props: {},
          },
          {
            componentName: 'AFloatButton',
            props: {},
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
