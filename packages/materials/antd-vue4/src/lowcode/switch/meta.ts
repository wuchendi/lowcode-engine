import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (switch); see https://antdv.com/components/switch-cn
const meta = {
  componentName: 'ASwitch',
  title: {
    type: 'i18n',
    'zh-CN': '开关',
    'en-US': 'Switch',
  },
  description: {
    type: 'i18n',
    'zh-CN': '开关选择器。',
    'en-US': 'Switching Selector.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据录入',
    'en-US': 'Data Entry',
  },
  docUrl: 'https://antdv.com/components/switch-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'autofocus',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '组件自动获取焦点',
            'en-US': 'autofocus',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '组件自动获取焦点',
            'en-US': 'get focus when component mounted',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'v-model:checked',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定当前是否选中',
            'en-US': 'v-model:checked',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定当前是否选中',
            'en-US': 'determine whether the Switch is checked',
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
        name: 'checkedChildren',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选中时的内容',
            'en-US': 'checkedChildren',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选中时的内容',
            'en-US': 'content to be shown when the state is checked',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'checkedValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选中时的值',
            'en-US': 'Value for checked state',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选中时的值',
            'en-US': 'value for checked state',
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
            'en-US': 'Disable switch',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'Disable switch',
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
            'zh-CN': '加载中的开关',
            'en-US': 'Loading state of switch',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '加载中的开关',
            'en-US': 'loading state of switch',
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
            'zh-CN': '开关大小',
            'en-US': 'size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '开关大小，可选值：default small',
            'en-US': 'the size of the Switch, options: default small',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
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
        defaultValue: 'default',
      },
      {
        name: 'unCheckedChildren',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '非选中时的内容',
            'en-US': 'unCheckedChildren',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '非选中时的内容',
            'en-US': 'content to be shown when the state is unchecked',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'unCheckedValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '非选中时的值',
            'en-US': 'Value for unchecked state',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '非选中时的值',
            'en-US': 'value for unchecked state',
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
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '变化时回调函数',
            'en-US': 'trigger when the checked state is changing',
          },
          template:
            "onChange(extParams) {\n  // trigger when the checked state is changing\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onClick',
          description: {
            type: 'i18n',
            'zh-CN': '点击时回调函数',
            'en-US': 'trigger when clicked',
          },
          template:
            "onClick(extParams) {\n  // trigger when clicked\n  console.log('onClick', extParams)\n}",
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
        componentName: 'ASwitch',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
