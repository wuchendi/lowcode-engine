import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (radio); see https://vant-ui.github.io/vant/#/zh-CN/radio
const meta = {
  componentName: 'VanRadioGroup',
  title: {
    type: 'i18n',
    'zh-CN': '单选框 RadioGroup',
    'en-US': 'Radio RadioGroup',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/radio',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前选中项的标识符',
            'en-US': 'Name of checked radio',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前选中项的标识符',
            'en-US': 'Name of checked radio',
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
            'zh-CN': '是否禁用所有单选框',
            'en-US': 'Disable all radios',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用所有单选框',
            'en-US': 'Disable all radios',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
            'zh-CN': '所有单选框的图标大小',
            'en-US': 'iconSize',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '所有单选框的图标大小，默认单位为 px',
            'en-US': 'Icon size of all radios',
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
            'zh-CN': '所有单选框的选中状态颜色',
            'en-US': 'checkedColor',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '所有单选框的选中状态颜色',
            'en-US': 'Checked color of all radios',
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
            'zh-CN': '形状，可选值为 square dot',
            'en-US': 'Can be set to square dot',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'square',
                value: 'square',
              },
              {
                title: 'dot',
                value: 'dot',
              },
            ],
          },
        },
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
        'zh-CN': '单选框 RadioGroup',
        'en-US': 'Radio RadioGroup',
      },
      screenshot: './screenshots/radio-group.webp',
      schema: {
        componentName: 'VanRadioGroup',
        props: {
          modelValue: 'a',
        },
        children: [
          {
            componentName: 'VanRadio',
            props: {
              value: 'a',
            },
            children: '选项一',
          },
          {
            componentName: 'VanRadio',
            props: {
              value: 'b',
            },
            children: '选项二',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
