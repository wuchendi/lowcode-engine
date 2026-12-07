import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (popconfirm); see https://element.eleme.cn/#/zh-CN/component/popconfirm
const meta = {
  componentName: 'ElPopconfirm',
  title: {
    type: 'i18n',
    'zh-CN': '气泡确认框',
    'en-US': 'Popconfirm',
  },
  description: {
    type: 'i18n',
    'zh-CN': '点击元素，弹出气泡确认框。',
    'en-US': 'A simple confirmation dialog of an element click action.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '其他',
    'en-US': 'Others',
  },
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/popconfirm',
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
        setter: 'StringSetter',
        supportVariable: true,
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
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'icon',
            'en-US': 'Icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Icon',
            'en-US': 'Icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 'el-icon-question',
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
            "onConfirm(extParams) {\n  // triggers when click confirm button\n  console.log('onConfirm', extParams)\n}",
        },
        {
          name: 'onCancel',
          description: {
            type: 'i18n',
            'zh-CN': '点击取消按钮时触发',
            'en-US': 'triggers when click cancel button',
          },
          template:
            "onCancel(extParams) {\n  // triggers when click cancel button\n  console.log('onCancel', extParams)\n}",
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
