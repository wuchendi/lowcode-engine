import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (switch); see https://element-plus.org/zh-CN/component/switch.html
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
  docUrl: 'https://element-plus.org/zh-CN/component/switch.html',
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
            'zh-CN':
              '绑定值，必须等于 active-value 或 inactive-value，默认为 Boolean 类型',
            'en-US':
              "binding value, it should be equivalent to either active-value or inactive-value, by default it's boolean type",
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
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示加载中',
            'en-US': 'loading',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示加载中',
            'en-US': 'whether Switch is in loading state',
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
            'zh-CN': 'switch 的大小',
            'en-US': 'Size of Switch',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'switch 的大小',
            'en-US': 'size of Switch',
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
        name: 'width',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'switch 的宽度',
            'en-US': 'Width of Switch',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'switch 的宽度',
            'en-US': 'width of Switch',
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
        name: 'inlinePrompt',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '无论图标或文本是否显示在点内',
            'en-US': 'inlinePrompt',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '无论图标或文本是否显示在点内，只会呈现文本的第一个字符',
            'en-US':
              'whether icon or text is displayed inside dot, only the first character will be rendered for text',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'activeIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'activeIcon',
            'en-US': 'activeIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'switch 状态为 on 时所显示图标，设置此项会忽略 active-text',
            'en-US':
              'component of the icon displayed when in on state, overrides active-text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'inactiveIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'inactiveIcon',
            'en-US': 'inactiveIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'switch 状态为 off 时所显示图标，设置此项会忽略 inactive-text',
            'en-US':
              'component of the icon displayed when in off state, overrides inactive-text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'activeActionIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'on状态下显示的图标组件',
            'en-US': 'activeActionIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'on状态下显示的图标组件',
            'en-US':
              'component of the icon displayed in action when in on state',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'inactiveActionIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'off状态下显示的图标组件',
            'en-US': 'inactiveActionIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'off状态下显示的图标组件',
            'en-US':
              'component of the icon displayed in action when in off state',
          },
        },
        setter: 'StringSetter',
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
            'zh-CN': 'switch 的状态为 off 时的文字描述',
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
            'zh-CN': 'activeValue',
            'en-US': 'activeValue',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'switch 状态为 on 时的值',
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
            'zh-CN': 'inactiveValue',
            'en-US': 'inactiveValue',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'switch的状态为 off 时的值',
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
            'zh-CN': '是否触发表单验证',
            'en-US': 'validateEvent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否触发表单验证',
            'en-US': 'whether to trigger form validation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'beforeChange',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'beforeChange',
            'en-US': 'beforeChange',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'switch 状态改变前的钩子，返回 false 或者返回 Promise 且被 reject 则停止切换',
            'en-US':
              'before-change hook before the switch state changes. If false is returned or a Promise is returned and then is rejected, will stop switching',
          },
        },
        setter: [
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
            'zh-CN': 'input 的 id',
            'en-US': 'Id for input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'input 的 id',
            'en-US': 'id for input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'tabindex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tabindex',
            'en-US': 'Tabindex for input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'input 的 tabindex',
            'en-US': 'tabindex for input',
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
        name: 'ariaLabel',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'ariaLabel',
            'en-US': 'ariaLabel',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '等价于原生 input aria-label 属性',
            'en-US': 'same as aria-label in native input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'active-action',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义 active 行为',
            'en-US': 'Customize active action',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 active 行为',
            'en-US': 'customize active action',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element-plus',
              component: 'ElSvgIcon',
              nameProp: 'name',
              wrapper: 'ElIcon',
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
      {
        name: 'inactive-action',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'inactive-action',
            'en-US': 'Customize inactive action',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 inactive 行为',
            'en-US': 'customize inactive action',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element-plus',
              component: 'ElSvgIcon',
              nameProp: 'name',
              wrapper: 'ElIcon',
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
      {
        name: 'active',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义 on 状态的内容',
            'en-US': 'Customize active content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 on 状态的内容',
            'en-US': 'customize active content',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element-plus',
              component: 'ElSvgIcon',
              nameProp: 'name',
              wrapper: 'ElIcon',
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
      {
        name: 'inactive',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义 off 状态的内容',
            'en-US': 'Customize inactive content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 off 状态的内容',
            'en-US': 'customize inactive content',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element-plus',
              component: 'ElSvgIcon',
              nameProp: 'name',
              wrapper: 'ElIcon',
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
            'zh-CN': 'switch 状态发生变化时的回调函数',
            'en-US': 'triggers when value changes',
          },
          template:
            "onChange(...args, extParams) {\n  // triggers when value changes\n  console.log('onChange', ...args)\n}",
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
