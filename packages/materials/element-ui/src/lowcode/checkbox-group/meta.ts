import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (checkbox); see https://element.eleme.cn/#/zh-CN/component/checkbox
const meta = {
  componentName: 'ElCheckboxGroup',
  title: {
    type: 'i18n',
    'zh-CN': '多选框 CheckboxGroup',
    'en-US': 'Checkbox CheckboxGroup',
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/checkbox',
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
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '多选框组尺寸',
            'en-US': 'size',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '多选框组尺寸，仅对按钮形式的 Checkbox 或带有边框的 Checkbox 有效',
            'en-US': 'size of checkbox buttons or bordered checkboxes',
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
            'en-US': 'whether the nesting checkboxes are disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'min',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'min',
            'en-US': 'min',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可被勾选的 checkbox 的最小数量',
            'en-US': 'minimum number of checkbox checked',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'max',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'max',
            'en-US': 'max',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可被勾选的 checkbox 的最大数量',
            'en-US': 'maximum number of checkbox checked',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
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
            'zh-CN': '按钮形式的 Checkbox 激活时的文本颜色',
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
            'zh-CN': '按钮形式的 Checkbox 激活时的填充色和边框色',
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
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '当绑定值变化时触发的事件',
            'en-US': 'triggers when the binding value changes',
          },
          template:
            "onChange(extParams) {\n  // triggers when the binding value changes\n  console.log('onChange', extParams)\n}",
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
        'zh-CN': '多选框 CheckboxGroup',
        'en-US': 'Checkbox CheckboxGroup',
      },
      screenshot: './screenshots/checkbox-group.webp',
      schema: {
        componentName: 'ElCheckboxGroup',
        props: {
          value: [],
        },
        children: [
          {
            componentName: 'ElCheckbox',
            props: {
              label: 'a',
            },
            children: '选项一',
          },
          {
            componentName: 'ElCheckbox',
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
