import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (float-button); see https://ant.design/components/float-button-cn
const meta = {
  componentName: 'FloatButton.Group',
  title: '悬浮按钮 Group',
  group: 'Ant Design 组件',
  category: '通用',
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
            'en-US': 'shape',
          },
          tip: '设置包含的 FloatButton 按钮形状',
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
          tip: '触发方式（有触发方式为菜单模式）',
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
          tip: '受控展开，需配合 trigger 一起使用',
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
            'en-US': 'closeIcon',
          },
          tip: '自定义关闭按钮',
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
        name: 'placement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义菜单弹出位置',
            'en-US': 'placement',
          },
          tip: '自定义菜单弹出位置',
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
          description: '展开收起时的回调，需配合 trigger 一起使用',
          template:
            "onOpenChange(...args) {\n  // 展开收起时的回调，需配合 trigger 一起使用\n  console.log('onOpenChange', ...args)\n}",
        },
        {
          name: 'onClick',
          description: '点击按钮时的回调（仅在菜单模式中有效）',
          template:
            "onClick(...args) {\n  // 点击按钮时的回调（仅在菜单模式中有效）\n  console.log('onClick', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '悬浮按钮 Group',
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'FloatButton.Group',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
