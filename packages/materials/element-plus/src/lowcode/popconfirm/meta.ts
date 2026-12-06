import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (popconfirm); see https://element-plus.org/zh-CN/component/popconfirm.html
const meta = {
  componentName: 'ElPopconfirm',
  title: {
    type: 'i18n',
    'zh-CN': '气泡确认框',
    'en-US': 'Popconfirm',
  },
  description: {
    type: 'i18n',
    'zh-CN': '点击某个元素弹出一个简单的气泡确认框',
    'en-US': 'A simple confirmation dialog of an element click action.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '反馈组件',
    'en-US': 'Feedback',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/popconfirm.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标题',
            'en-US': 'Title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题',
            'en-US': 'Title',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'effect',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'effect',
            'en-US': 'Tooltip theme',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Tooltip theme, built-in theme: dark / light',
            'en-US': 'Tooltip theme, built-in theme: dark / light',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'dark',
                value: 'dark',
              },
              {
                title: 'light',
                value: 'light',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'light',
      },
      {
        name: 'confirmButtonText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '确认按钮文字',
            'en-US': 'Confirm button text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '确认按钮文字',
            'en-US': 'Confirm button text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'cancelButtonText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '取消按钮文字',
            'en-US': 'Cancel button text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '取消按钮文字',
            'en-US': 'Cancel button text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'confirmButtonType',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '确认按钮类型',
            'en-US': 'Confirm button type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '确认按钮类型',
            'en-US': 'Confirm button type',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'primary',
                value: 'primary',
              },
              {
                title: 'success',
                value: 'success',
              },
              {
                title: 'warning',
                value: 'warning',
              },
              {
                title: 'danger',
                value: 'danger',
              },
              {
                title: 'info',
                value: 'info',
              },
              {
                title: 'text',
                value: 'text',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'primary',
      },
      {
        name: 'cancelButtonType',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '取消按钮类型',
            'en-US': 'Cancel button type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '取消按钮类型',
            'en-US': 'Cancel button type',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'primary',
                value: 'primary',
              },
              {
                title: 'success',
                value: 'success',
              },
              {
                title: 'warning',
                value: 'warning',
              },
              {
                title: 'danger',
                value: 'danger',
              },
              {
                title: 'info',
                value: 'info',
              },
              {
                title: 'text',
                value: 'text',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'text',
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义图标',
            'en-US': 'Icon Component',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义图标',
            'en-US': 'Icon Component',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'QuestionFilled',
      },
      {
        name: 'iconColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Icon 颜色',
            'en-US': 'Icon color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Icon 颜色',
            'en-US': 'Icon color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#f90',
      },
      {
        name: 'hideIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否隐藏 Icon',
            'en-US': 'Is hide Icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否隐藏 Icon',
            'en-US': 'is hide Icon',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'hideAfter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '关闭时的延迟',
            'en-US': 'Delay of disappear',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '关闭时的延迟',
            'en-US': 'delay of disappear, in millisecond',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 200,
      },
      {
        name: 'teleported',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'teleported',
            'en-US': 'teleported',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否将 popover 的下拉列表插入至 body 元素',
            'en-US': 'whether popconfirm is teleported to the body',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'persistent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'persistent',
            'en-US': 'persistent',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '当 popover 组件长时间不触发且 persistent 属性设置为 false 时, popover 将会被删除',
            'en-US':
              'when popconfirm inactive and persistent is false , popconfirm will be destroyed',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'width',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '弹层宽度',
            'en-US': 'Popconfirm width',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '弹层宽度，最小宽度 150px',
            'en-US': 'popconfirm width, min width 150px',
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
        defaultValue: '150',
      },
      {
        name: 'reference',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'reference',
            'en-US': 'reference',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '触发 Popconfirm 显示的 HTML 元素',
            'en-US': 'HTML element that triggers Popconfirm',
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
        name: 'actions',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'actions',
            'en-US': 'actions',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'content of the Popconfirm footer',
            'en-US': 'content of the Popconfirm footer',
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
          name: 'onConfirm',
          description: {
            type: 'i18n',
            'zh-CN': '点击确认按钮时触发',
            'en-US': 'triggers when click confirm button',
          },
          template:
            "onConfirm(...args, extParams) {\n  // triggers when click confirm button\n  console.log('onConfirm', ...args)\n}",
        },
        {
          name: 'onCancel',
          description: {
            type: 'i18n',
            'zh-CN': '点击取消按钮时触发',
            'en-US': 'triggers when click cancel button',
          },
          template:
            "onCancel(...args, extParams) {\n  // triggers when click cancel button\n  console.log('onCancel', ...args)\n}",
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
        'zh-CN': '气泡确认框',
        'en-US': 'Popconfirm',
      },
      screenshot: './screenshots/popconfirm.webp',
      schema: {
        componentName: 'ElPopconfirm',
        props: {
          title: '标题',
          content: '内容',
          reference: {
            type: 'JSSlot',
            value: [
              {
                componentName: 'ElButton',
                props: {},
                children: '气泡确认框',
              },
            ],
          },
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
