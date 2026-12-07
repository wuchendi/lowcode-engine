import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (float-button); see https://ant.design/components/float-button-cn
const meta = {
  componentName: 'FloatButton.Group',
  title: {
    type: 'i18n',
    'zh-CN': '悬浮按钮 Group',
    'en-US': 'FloatButton Group',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '通用',
    'en-US': 'General',
  },
  docUrl: 'https://ant.design/components/float-button-cn',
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
        name: 'open',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '受控展开',
            'en-US': 'open',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '受控展开，需配合 trigger 一起使用',
            'en-US': 'Whether the menu is visible or not, use it with trigger',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'closeIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义关闭按钮',
            'en-US': 'Customize close button icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义关闭按钮',
            'en-US': 'Customize close button icon',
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
        name: 'placement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义菜单弹出位置',
            'en-US': 'placement',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义菜单弹出位置',
            'en-US': 'Customize menu animation placement',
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
                title: 'left',
                value: 'left',
              },
              {
                title: 'right',
                value: 'right',
              },
              {
                title: 'bottom',
                value: 'bottom',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'top',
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
            'zh-CN': '展开收起时的回调，需配合 trigger 一起使用',
            'en-US':
              'Callback executed when active menu is changed, use it with trigger',
          },
          template:
            "onOpenChange(...args) {\n  // Callback executed when active menu is changed, use it with trigger\n  console.log('onOpenChange', ...args)\n}",
        },
        {
          name: 'onClick',
          description: {
            type: 'i18n',
            'zh-CN': '点击按钮时的回调（仅在菜单模式中有效）',
            'en-US':
              'Set the handler to handle click event (only work in Menu mode)',
          },
          template:
            "onClick(...args) {\n  // Set the handler to handle click event (only work in Menu mode)\n  console.log('onClick', ...args)\n}",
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
        'zh-CN': '悬浮按钮 Group',
        'en-US': 'FloatButton Group',
      },
      screenshot: './screenshots/float-button-group.webp',
      schema: {
        componentName: 'FloatButton.Group',
        children: [
          {
            componentName: 'FloatButton',
            props: {},
          },
          {
            componentName: 'FloatButton',
            props: {},
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
