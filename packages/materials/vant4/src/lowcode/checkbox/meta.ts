import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (checkbox); see https://vant-ui.github.io/vant/#/zh-CN/checkbox
const meta = {
  componentName: 'VanCheckbox',
  title: {
    type: 'i18n',
    'zh-CN': '复选框',
    'en-US': 'Checkbox',
  },
  description: {
    type: 'i18n',
    'zh-CN': '在一组备选项中进行多选。',
    'en-US': 'A group of options for multiple choices.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/checkbox',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为选中状态',
            'en-US': 'Check status',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为选中状态',
            'en-US': 'Check status',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标识符',
            'en-US': 'Checkbox name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标识符，通常为一个唯一的字符串或数字',
            'en-US': 'Checkbox name, usually a unique string or number',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'shape',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '形状',
            'en-US': 'shape',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '形状，可选值为 square',
            'en-US': 'Can be set to square',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'round',
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用复选框',
            'en-US': 'Disable checkbox',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用复选框',
            'en-US': 'Disable checkbox',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'labelDisabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用复选框文本点击',
            'en-US': 'labelDisabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用复选框文本点击',
            'en-US': 'Whether to disable label click',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'labelPosition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文本位置',
            'en-US': 'labelPosition',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文本位置，可选值为 left',
            'en-US': 'Can be set to left',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'right',
      },
      {
        name: 'iconSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标大小',
            'en-US': 'Icon size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标大小，默认单位为 px',
            'en-US': 'Icon size',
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
        defaultValue: '20px',
      },
      {
        name: 'checkedColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选中状态颜色',
            'en-US': 'Checked color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选中状态颜色',
            'en-US': 'Checked color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#1989fa',
      },
      {
        name: 'bindGroup',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否与复选框组绑定',
            'en-US': 'bindGroup',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否与复选框组绑定',
            'en-US': 'Whether to bind with CheckboxGroup',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'indeterminate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为不确定状态',
            'en-US': 'Whether indeterminate status',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为不确定状态',
            'en-US': 'Whether indeterminate status',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义图标',
            'en-US': 'Custom icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义图标',
            'en-US': 'Custom icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'vant',
              component: 'VanIcon',
              nameProp: 'name',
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
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '当绑定值变化时触发的事件',
            'en-US': 'Emitted when value changed',
          },
          template:
            "onChange(extParams) {\n  // Emitted when value changed\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onClick',
          description: {
            type: 'i18n',
            'zh-CN': '点击复选框时触发',
            'en-US': 'Emitted when the checkbox is clicked',
          },
          template:
            "onClick(extParams) {\n  // Emitted when the checkbox is clicked\n  console.log('onClick', extParams)\n}",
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
        'zh-CN': '复选框',
        'en-US': 'Checkbox',
      },
      screenshot: './screenshots/checkbox.webp',
      schema: {
        componentName: 'VanCheckbox',
        props: {},
        children: '复选框',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
