import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (checkbox); see https://vant-ui.github.io/vant/#/zh-CN/checkbox
const meta = {
  componentName: 'VanCheckboxGroup',
  title: {
    type: 'i18n',
    'zh-CN': '复选框 CheckboxGroup',
    'en-US': 'Checkbox CheckboxGroup',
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
            'zh-CN': '所有选中项的标识符',
            'en-US': 'v-model',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '所有选中项的标识符',
            'en-US': 'Names of all checked checkboxes',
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
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用所有复选框',
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用所有复选框',
            'en-US': 'Whether to disable all checkboxes',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'max',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '最大可选数',
            'en-US': 'max',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '最大可选数，0 为无限制',
            'en-US': 'Maximum amount of checked options',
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
        name: 'direction',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '排列方向',
            'en-US': 'Direction',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '排列方向，可选值为 horizontal',
            'en-US': 'Direction, can be set to horizontal',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'vertical',
      },
      {
        name: 'iconSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '所有复选框的图标大小',
            'en-US': 'iconSize',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '所有复选框的图标大小，默认单位为 px',
            'en-US': 'Icon size of all checkboxes',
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
            'zh-CN': '所有复选框的选中状态颜色',
            'en-US': 'checkedColor',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '所有复选框的选中状态颜色',
            'en-US': 'Checked color of all checkboxes',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#1989fa',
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
        'zh-CN': '复选框 CheckboxGroup',
        'en-US': 'Checkbox CheckboxGroup',
      },
      screenshot: './screenshots/checkbox-group.webp',
      schema: {
        componentName: 'VanCheckboxGroup',
        props: {
          modelValue: [],
        },
        children: [
          {
            componentName: 'VanCheckbox',
            props: {
              name: 'a',
            },
            children: '选项一',
          },
          {
            componentName: 'VanCheckbox',
            props: {
              name: 'b',
            },
            children: '选项二',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
