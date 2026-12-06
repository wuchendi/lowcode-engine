import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (color-picker-panel); see https://element-plus.org/zh-CN/component/color-picker-panel.html
const meta = {
  componentName: 'ElColorPickerPanel',
  title: {
    type: 'i18n',
    'zh-CN': '颜色选择器面板 beta',
    'en-US': 'ColorPickerPanel',
  },
  description: {
    type: 'i18n',
    'zh-CN': 'ColorPickerPanel是ColorPicker的核心组件。',
    'en-US': 'ColorPickerPanel is the core component of ColorPicker.',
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
  docUrl: 'https://element-plus.org/zh-CN/component/color-picker-panel.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'v-model',
            'en-US': 'Binding value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'binding value',
            'en-US': 'binding value',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'border',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'border',
            'en-US': 'border',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether the color picker panel is bordered',
            'en-US': 'whether the color picker panel is bordered',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'disabled',
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether to disable the color picker',
            'en-US': 'whether to disable the color picker',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'showAlpha',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'showAlpha',
            'en-US': 'showAlpha',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether to display the alpha slider',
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
            'zh-CN': 'color format of v-model',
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
        name: 'predefine',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'predefine',
            'en-US': 'Predefined color options',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'predefined color options',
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
            'zh-CN': 'validateEvent',
            'en-US': 'validateEvent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether to trigger form validation',
            'en-US': 'whether to trigger form validation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'hueSliderClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'hueSliderClass',
            'en-US': 'hueSliderClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'class names will be passed to hue-slider',
            'en-US': 'class names will be passed to hue-slider',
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
        name: 'hueSliderStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'hueSliderStyle',
            'en-US': 'hueSliderStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'styles will be passed to hue-slider',
            'en-US': 'styles will be passed to hue-slider',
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
        name: 'footer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'footer',
            'en-US': 'footer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'content to append after the Input',
            'en-US': 'content to append after the Input',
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
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '颜色选择器面板 beta',
        'en-US': 'ColorPickerPanel',
      },
      screenshot: './screenshots/color-picker-panel.webp',
      schema: {
        componentName: 'ElColorPickerPanel',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
