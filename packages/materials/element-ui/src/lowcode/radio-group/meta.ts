import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (radio); see https://element.eleme.cn/#/zh-CN/component/radio
const meta = {
  componentName: 'ElRadioGroup',
  title: {
    type: 'i18n',
    'zh-CN': '单选框 RadioGroup',
    'en-US': 'Radio RadioGroup',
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/radio',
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
        ],
        supportVariable: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '单选框组尺寸',
            'en-US': 'size',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '单选框组尺寸，仅对按钮形式的 Radio 或带有边框的 Radio 有效',
            'en-US': 'the size of radio buttons or bordered radios',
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
            'en-US': 'whether the nesting radios are disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'textColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'textColor',
            'en-US': 'textColor',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '按钮形式的 Radio 激活时的文本颜色',
            'en-US': 'font color when button is active',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#ffffff',
      },
      {
        name: 'fill',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'fill',
            'en-US': 'fill',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '按钮形式的 Radio 激活时的填充色和边框色',
            'en-US': 'border and background color when button is active',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#409EFF',
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onInput',
          description: {
            type: 'i18n',
            'zh-CN': '绑定值变化时触发的事件',
            'en-US': 'input',
          },
          template:
            "onInput(extParams) {\n  // input\n  console.log('onInput', extParams)\n}",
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
        componentName: 'ElRadioGroup',
        props: {
          value: 'a',
        },
        children: [
          {
            componentName: 'ElRadio',
            props: {
              label: 'a',
            },
            children: '选项一',
          },
          {
            componentName: 'ElRadio',
            props: {
              label: 'b',
            },
            children: '选项二',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
