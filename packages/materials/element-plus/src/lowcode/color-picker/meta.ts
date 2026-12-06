import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (color-picker); see https://element-plus.org/zh-CN/component/color-picker.html
const meta = {
  componentName: 'ElColorPicker',
  title: {
    type: 'i18n',
    'zh-CN': '颜色选择器',
    'en-US': 'ColorPicker',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于颜色选择，支持多种格式。',
    'en-US':
      'ColorPicker is a color selector supporting multiple color formats.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '表单组件',
    'en-US': 'Form',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/color-picker.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选中项绑定值',
            'en-US': 'Binding value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选中项绑定值',
            'en-US': 'binding value',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'whether to disable the ColorPicker',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'clearable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'clearable',
            'en-US': 'clearable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether to show clear button',
            'en-US': 'whether to show clear button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '尺寸',
            'en-US': 'Size of ColorPicker',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '尺寸',
            'en-US': 'size of ColorPicker',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'large',
                value: 'large',
              },
              {
                title: 'default',
                value: 'default',
              },
              {
                title: 'small',
                value: 'small',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'showAlpha',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否支持透明度选择',
            'en-US': 'showAlpha',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否支持透明度选择',
            'en-US': 'whether to display the alpha slider',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'colorFormat',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'colorFormat',
            'en-US': 'Color format of v-model',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '写入 v-model 的颜色的格式',
            'en-US': 'color format of v-model',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'rgb',
                value: 'rgb',
              },
              {
                title: 'prgb',
                value: 'prgb',
              },
              {
                title: 'hex',
                value: 'hex',
              },
              {
                title: 'hex3',
                value: 'hex3',
              },
              {
                title: 'hex4',
                value: 'hex4',
              },
              {
                title: 'hex6',
                value: 'hex6',
              },
              {
                title: 'hex8',
                value: 'hex8',
              },
              {
                title: 'name',
                value: 'name',
              },
              {
                title: 'hsl',
                value: 'hsl',
              },
              {
                title: 'hsv',
                value: 'hsv',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'popperClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popperClass',
            'en-US': 'popperClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'ColorPicker 下拉框的类名',
            'en-US': "custom class name for ColorPicker's dropdown",
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'popperStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popperStyle',
            'en-US': 'popperStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': "custom style for ColorPicker's dropdown",
            'en-US': "custom style for ColorPicker's dropdown",
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'predefine',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '预定义颜色',
            'en-US': 'Predefined color options',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '预定义颜色',
            'en-US': 'predefined color options',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'validateEvent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入时是否触发表单的校验',
            'en-US': 'validateEvent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入时是否触发表单的校验',
            'en-US': 'whether to trigger form validation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'tabindex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tabindex',
            'en-US': 'ColorPicker tabindex',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'ColorPicker 的 tabindex',
            'en-US': 'ColorPicker tabindex',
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
        name: 'ariaLabel',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'ariaLabel',
            'en-US': 'ColorPicker aria-label',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'ColorPicker aria-label',
            'en-US': 'ColorPicker aria-label',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'emptyValues',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'emptyValues',
            'en-US': 'Empty values of component',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'empty values of component, see config-provider',
            'en-US': 'empty values of component, see config-provider',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'valueOnClear',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'valueOnClear',
            'en-US': 'Clear return value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'clear return value, see config-provider',
            'en-US': 'clear return value, see config-provider',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'id',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'id',
            'en-US': 'ColorPicker id',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'ColorPicker 的 id',
            'en-US': 'ColorPicker id',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
            'zh-CN': 'whether color-picker popper is teleported to the body',
            'en-US': 'whether color-picker popper is teleported to the body',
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
              'when color-picker inactive and persistent is false, the color panel will be destroyed',
            'en-US':
              'when color-picker inactive and persistent is false, the color panel will be destroyed',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'appendTo',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'appendTo',
            'en-US': 'appendTo',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'which element the color-picker panel appends to',
            'en-US': 'which element the color-picker panel appends to',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
            'zh-CN': '当绑定值变化时触发',
            'en-US': 'triggers when input value changes',
          },
          template:
            "onChange(...args, extParams) {\n  // triggers when input value changes\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onActiveChange',
          description: {
            type: 'i18n',
            'zh-CN': '面板中当前显示的颜色发生改变时触发',
            'en-US': 'triggers when the current active color changes',
          },
          template:
            "onActiveChange(...args, extParams) {\n  // triggers when the current active color changes\n  console.log('onActiveChange', ...args)\n}",
        },
        {
          name: 'onFocus',
          description: {
            type: 'i18n',
            'zh-CN': 'triggers when Component focuses',
            'en-US': 'triggers when Component focuses',
          },
          template:
            "onFocus(...args, extParams) {\n  // triggers when Component focuses\n  console.log('onFocus', ...args)\n}",
        },
        {
          name: 'onBlur',
          description: {
            type: 'i18n',
            'zh-CN': 'triggers when Component blurs',
            'en-US': 'triggers when Component blurs',
          },
          template:
            "onBlur(...args, extParams) {\n  // triggers when Component blurs\n  console.log('onBlur', ...args)\n}",
        },
        {
          name: 'onClear',
          description: {
            type: 'i18n',
            'zh-CN': 'triggers when the clear button is clicked',
            'en-US': 'triggers when the clear button is clicked',
          },
          template:
            "onClear(...args, extParams) {\n  // triggers when the clear button is clicked\n  console.log('onClear', ...args)\n}",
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
        'zh-CN': '颜色选择器',
        'en-US': 'ColorPicker',
      },
      screenshot: './screenshots/color-picker.webp',
      schema: {
        componentName: 'ElColorPicker',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
