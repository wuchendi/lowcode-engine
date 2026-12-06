import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (picker-group); see https://vant-ui.github.io/vant/#/zh-CN/picker-group
const meta = {
  componentName: 'VanPickerGroup',
  title: {
    type: 'i18n',
    'zh-CN': '选择器组',
    'en-US': 'PickerGroup',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于结合多个 Picker 选择器组件，在一次交互中完成多个值的选择。',
    'en-US':
      'Used to combine multiple Picker components, allow users to select multiple value.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '表单组件',
    'en-US': 'Form Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/picker-group',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model:active-tab',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前选中的标签',
            'en-US': 'Index of active tab',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置当前选中的标签',
            'en-US': 'Set index of active tab',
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
        name: 'tabs',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标签页的标题',
            'en-US': 'Titles of tabs',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置标签页的标题',
            'en-US': 'Titles of tabs',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'StringSetter',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '顶部栏标题',
            'en-US': 'Toolbar title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '顶部栏标题',
            'en-US': 'Toolbar title',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'showToolbar',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示顶部栏',
            'en-US': 'Whether to show toolbar',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示顶部栏',
            'en-US': 'Whether to show toolbar',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'nextStepText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下一步按钮的文字',
            'en-US': 'nextStepText',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下一步按钮的文字',
            'en-US': 'Text of next step button',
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
            'zh-CN': '确认按钮的文字',
            'en-US': 'Text of confirm button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '确认按钮的文字',
            'en-US': 'Text of confirm button',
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
            'zh-CN': '取消按钮的文字',
            'en-US': 'Text of cancel button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '取消按钮的文字',
            'en-US': 'Text of cancel button',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'toolbar',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义整个顶部栏的内容',
            'en-US': 'Custom toolbar content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义整个顶部栏的内容',
            'en-US': 'Custom toolbar content',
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
        name: 'confirm',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义确认按钮内容',
            'en-US': 'Custom confirm button text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义确认按钮内容',
            'en-US': 'Custom confirm button text',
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
        name: 'cancel',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义取消按钮内容',
            'en-US': 'Custom cancel button text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义取消按钮内容',
            'en-US': 'Custom cancel button text',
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
      events: [],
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
        'zh-CN': '选择器组',
        'en-US': 'PickerGroup',
      },
      screenshot: './screenshots/picker-group.webp',
      schema: {
        componentName: 'VanPickerGroup',
        props: {
          title: '选择器组',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
