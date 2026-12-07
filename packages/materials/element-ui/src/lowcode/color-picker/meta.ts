import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (color-picker); see https://element.eleme.cn/#/zh-CN/component/color-picker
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/color-picker',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '绑定值',
            'en-US': 'Binding value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '绑定值',
            'en-US': 'binding value',
          },
        },
        setter: 'ColorSetter',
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
                title: 'medium',
                value: 'medium',
              },
              {
                title: 'small',
                value: 'small',
              },
              {
                title: 'mini',
                value: 'mini',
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
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'hsl',
                value: 'hsl',
              },
              {
                title: 'hsv',
                value: 'hsv',
              },
              {
                title: 'hex',
                value: 'hex',
              },
              {
                title: 'rgb',
                value: 'rgb',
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
        setter: 'StringSetter',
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
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'ColorSetter',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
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
            "onChange(extParams) {\n  // triggers when input value changes\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onActive-change',
          description: {
            type: 'i18n',
            'zh-CN': '面板中当前显示的颜色发生改变时触发',
            'en-US': 'triggers when the current active color changes',
          },
          template:
            "onActiveChange(extParams) {\n  // triggers when the current active color changes\n  console.log('onActiveChange', extParams)\n}",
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
