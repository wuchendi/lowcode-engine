import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (input); see https://1x.antdv.com/components/input-cn/
const meta = {
  componentName: 'AInput',
  title: {
    type: 'i18n',
    'zh-CN': '输入框',
    'en-US': 'Input',
  },
  description: {
    type: 'i18n',
    'zh-CN': '通过鼠标或键盘输入内容，是最基础的表单域的包装。',
    'en-US':
      'A basic widget for getting the user input is a text field. Keyboard and mouse can be used for providing or changing data.',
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
  docUrl: 'https://1x.antdv.com/components/input-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'addonAfter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '带标签的 input',
            'en-US': 'addonAfter',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '带标签的 input，设置后置标签',
            'en-US':
              'The label text displayed after (on the right side of) the input field.',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'addonBefore',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '带标签的 input',
            'en-US': 'addonBefore',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '带标签的 input，设置前置标签',
            'en-US':
              'The label text displayed before (on the left side of) the input field.',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'defaultValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框默认内容',
            'en-US': 'The initial input content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框默认内容',
            'en-US': 'The initial input content',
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
            'zh-CN': '是否禁用状态',
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用状态，默认为 false',
            'en-US': 'Whether the input is disabled.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'id',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框的 id',
            'en-US': 'The ID for input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框的 id',
            'en-US': 'The ID for input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'maxLength',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '最大长度',
            'en-US': 'Max length',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '最大长度',
            'en-US': 'max length',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'prefix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '带有前缀图标的 input',
            'en-US': 'prefix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '带有前缀图标的 input',
            'en-US': 'The prefix icon for the Input.',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd3',
              component: 'AIcon',
              nameProp: 'type',
            },
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '控件大小',
            'en-US': 'size',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '控件大小。注：标准表单内的输入框大小限制为 large。可选 large default small',
            'en-US':
              'The size of the input box. Note: in the context of a form, the large size is used. Available: large default small',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'default',
      },
      {
        name: 'suffix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '带有后缀图标的 input',
            'en-US': 'suffix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '带有后缀图标的 input',
            'en-US': 'The suffix icon for the Input.',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd3',
              component: 'AIcon',
              nameProp: 'type',
            },
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '声明 input 类型',
            'en-US': 'The type of input',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '声明 input 类型，同原生 input 标签的 type 属性，见：MDN(请直接使用 Input.TextArea 代替 type="textarea")。',
            'en-US':
              'The type of input, see: MDN(use Input.TextArea instead of type="textarea")',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'text',
      },
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框内容',
            'en-US': 'The input content value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框内容',
            'en-US': 'The input content value',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'allowClear',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '可以点击清除图标删除内容',
            'en-US': 'allowClear',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可以点击清除图标删除内容',
            'en-US': 'allow to remove input content with clear icon',
          },
        },
        setter: 'BoolSetter',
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
            'zh-CN': '输入框内容变化时的回调',
            'en-US': 'callback when user input',
          },
          template:
            "onChange(extParams) {\n  // callback when user input\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onPressEnter',
          description: {
            type: 'i18n',
            'zh-CN': '按下回车的回调',
            'en-US':
              'The callback function that is triggered when Enter key is pressed.',
          },
          template:
            "onPressEnter(extParams) {\n  // The callback function that is triggered when Enter key is pressed.\n  console.log('onPressEnter', extParams)\n}",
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
        'zh-CN': '输入框',
        'en-US': 'Input',
      },
      screenshot: './screenshots/input.webp',
      schema: {
        componentName: 'AInput',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
