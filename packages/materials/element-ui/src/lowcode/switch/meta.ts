import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (switch); see https://element.eleme.cn/#/zh-CN/component/switch
const meta = {
  componentName: 'ElSwitch',
  title: {
    type: 'i18n',
    'zh-CN': '开关',
    'en-US': 'Switch',
  },
  description: {
    type: 'i18n',
    'zh-CN': '表示两种相互对立的状态间的切换，多用于触发「开/关」。',
    'en-US': 'Switch is used for switching between two opposing states.',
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/switch',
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
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'Whether Switch is disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'whether Switch is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'width',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'switch 的宽度',
            'en-US': 'Width of Switch',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'switch 的宽度（像素）',
            'en-US': 'width of Switch',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 40,
      },
      {
        name: 'activeIconClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'activeIconClass',
            'en-US': 'activeIconClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'switch 打开时所显示图标的类名，设置此项会忽略 active-text',
            'en-US':
              'class name of the icon displayed when in on state, overrides active-text',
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
      },
      {
        name: 'inactiveIconClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'inactiveIconClass',
            'en-US': 'inactiveIconClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'switch 关闭时所显示图标的类名，设置此项会忽略 inactive-text',
            'en-US':
              'class name of the icon displayed when in off state, overrides inactive-text',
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
      },
      {
        name: 'activeText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'activeText',
            'en-US': 'activeText',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'switch 打开时的文字描述',
            'en-US': 'text displayed when in on state',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'inactiveText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'inactiveText',
            'en-US': 'inactiveText',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'switch 关闭时的文字描述',
            'en-US': 'text displayed when in off state',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'activeValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'switch 打开时的值',
            'en-US': 'activeValue',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'switch 打开时的值',
            'en-US': 'switch value when in on state',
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
        name: 'inactiveValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'switch 关闭时的值',
            'en-US': 'inactiveValue',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'switch 关闭时的值',
            'en-US': 'switch value when in off state',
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
        name: 'activeColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'switch 打开时的背景色',
            'en-US': 'activeColor',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'switch 打开时的背景色',
            'en-US': 'background color when in on state',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#409EFF',
      },
      {
        name: 'inactiveColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'switch 关闭时的背景色',
            'en-US': 'inactiveColor',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'switch 关闭时的背景色',
            'en-US': 'background color when in off state',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#C0CCDA',
      },
      {
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'name',
            'en-US': 'Input name of Switch',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'switch 对应的 name 属性',
            'en-US': 'input name of Switch',
          },
        },
        setter: 'StringSetter',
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
            'zh-CN': '改变 switch 状态时是否触发表单的校验',
            'en-US': 'whether to trigger form validation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
            'zh-CN': 'switch 状态发生变化时的回调函数',
            'en-US': 'triggers when value changes',
          },
          template:
            "onChange(extParams) {\n  // triggers when value changes\n  console.log('onChange', extParams)\n}",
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
        'zh-CN': '开关',
        'en-US': 'Switch',
      },
      screenshot: './screenshots/switch.webp',
      schema: {
        componentName: 'ElSwitch',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
