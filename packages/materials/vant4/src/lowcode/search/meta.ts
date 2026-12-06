import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (search); see https://vant-ui.github.io/vant/#/zh-CN/search
const meta = {
  componentName: 'VanSearch',
  title: {
    type: 'i18n',
    'zh-CN': '搜索',
    'en-US': 'Search',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于搜索场景的输入框组件。',
    'en-US': 'Input box component for search scenarios.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/search',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前输入的值',
            'en-US': 'Input value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前输入的值',
            'en-US': 'Input value',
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
        name: 'label',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '搜索框左侧文本',
            'en-US': 'Left side label',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '搜索框左侧文本',
            'en-US': 'Left side label',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '名称',
            'en-US': 'name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '名称，作为提交表单时的标识符',
            'en-US': 'As the identifier when submitting the form',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'shape',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '搜索框形状',
            'en-US': 'Shape of field',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '搜索框形状，可选值为 round',
            'en-US': 'Shape of field, can be set to round',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'square',
      },
      {
        name: 'id',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '搜索框 id',
            'en-US': 'Input id',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '搜索框 id，同时会设置 label 的 for 属性',
            'en-US':
              'Input id, the for attribute of the label also will be set',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'background',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '搜索框外部背景色',
            'en-US': 'Background color of field',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '搜索框外部背景色',
            'en-US': 'Background color of field',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#f2f2f2',
      },
      {
        name: 'maxlength',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入的最大字符数',
            'en-US': 'Max length of value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入的最大字符数',
            'en-US': 'Max length of value',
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
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '占位提示文字',
            'en-US': 'Placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '占位提示文字',
            'en-US': 'Placeholder',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'clearable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否启用清除图标',
            'en-US': 'Whether to be clearable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否启用清除图标，点击清除图标后会清空输入框',
            'en-US': 'Whether to be clearable',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'clearIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '清除图标名称或图片链接',
            'en-US': 'Clear icon name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '清除图标名称或图片链接，等同于 Icon 组件的 name 属性',
            'en-US': 'Clear icon name',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'vant',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 'clear',
      },
      {
        name: 'clearTrigger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '显示清除图标的时机',
            'en-US': 'clearTrigger',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '显示清除图标的时机，always 表示输入框不为空时展示，focus 表示输入框聚焦且不为空时展示',
            'en-US':
              'When to display the clear icon, always means to display the icon when value is not empty, focus means to display the icon when input is focused',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'focus',
      },
      {
        name: 'autofocus',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否自动聚焦',
            'en-US': 'Whether to auto focus',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否自动聚焦，iOS 系统不支持该属性',
            'en-US': 'Whether to auto focus, unsupported in iOS',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'showAction',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在搜索框右侧显示取消按钮',
            'en-US': 'showAction',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在搜索框右侧显示取消按钮',
            'en-US': 'Whether to show right action button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'actionText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '取消按钮文字',
            'en-US': 'Text of action button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '取消按钮文字',
            'en-US': 'Text of action button',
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
            'zh-CN': '是否禁用输入框',
            'en-US': 'Whether to disable field',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用输入框',
            'en-US': 'Whether to disable field',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'readonly',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否将输入框设为只读状态',
            'en-US': 'Whether to be readonly',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否将输入框设为只读状态，只读状态下无法输入内容',
            'en-US': 'Whether to be readonly',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'error',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否将输入内容标红',
            'en-US': 'error',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否将输入内容标红',
            'en-US': 'Whether to mark the input content in red',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'errorMessage',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '底部错误提示文案',
            'en-US': 'Error message',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '底部错误提示文案，为空时不展示',
            'en-US': 'Error message',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'formatter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入内容格式化函数',
            'en-US': 'Input value formatter',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入内容格式化函数',
            'en-US': 'Input value formatter',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'formatTrigger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '格式化函数触发的时机',
            'en-US': 'When to format value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '格式化函数触发的时机，可选值为 onBlur',
            'en-US': 'When to format value, can be set to onBlur',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'onChange',
      },
      {
        name: 'inputAlign',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框内容对齐方式',
            'en-US': 'Text align of field',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框内容对齐方式，可选值为 center right',
            'en-US': 'Text align of field, can be set to center right',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'center',
                value: 'center',
              },
              {
                title: 'right',
                value: 'right',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'left',
      },
      {
        name: 'leftIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框左侧图标名称或图片链接',
            'en-US': 'Left icon name',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '输入框左侧图标名称或图片链接，等同于 Icon 组件的 name 属性',
            'en-US': 'Left icon name',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'vant',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 'search',
      },
      {
        name: 'rightIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框右侧图标名称或图片链接',
            'en-US': 'Right icon name',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '输入框右侧图标名称或图片链接，等同于 Icon 组件的 name 属性',
            'en-US': 'Right icon name',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'vant',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'autocomplete',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'autocomplete',
            'en-US': 'autocomplete',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'input 标签原生的自动完成属性',
            'en-US': 'autocomplete attribute of native input element',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'left',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义左侧内容',
            'en-US': 'Custom left side content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义左侧内容（搜索框外）',
            'en-US': 'Custom left side content',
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
      {
        name: 'action',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义右侧内容',
            'en-US': 'Custom right button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义右侧内容（搜索框外），设置 show-action 属性后展示',
            'en-US': 'Custom right button, displayed when show-action is true',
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
      {
        name: 'left-icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义左侧图标',
            'en-US': 'Custom left icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义左侧图标（搜索框内）',
            'en-US': 'Custom left icon',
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
      {
        name: 'right-icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义右侧图标',
            'en-US': 'Custom right icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义右侧图标（搜索框内）',
            'en-US': 'Custom right icon',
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
      events: [
        {
          name: 'onSearch',
          description: {
            type: 'i18n',
            'zh-CN': '确定搜索时触发',
            'en-US': 'Emitted when confirming search',
          },
          template:
            "onSearch(extParams) {\n  // Emitted when confirming search\n  console.log('onSearch', extParams)\n}",
        },
        {
          name: 'onFocus',
          description: {
            type: 'i18n',
            'zh-CN': '输入框获得焦点时触发',
            'en-US': 'Emitted when input is focused',
          },
          template:
            "onFocus(extParams) {\n  // Emitted when input is focused\n  console.log('onFocus', extParams)\n}",
        },
        {
          name: 'onBlur',
          description: {
            type: 'i18n',
            'zh-CN': '输入框失去焦点时触发',
            'en-US': 'Emitted when input is blurred',
          },
          template:
            "onBlur(extParams) {\n  // Emitted when input is blurred\n  console.log('onBlur', extParams)\n}",
        },
        {
          name: 'onClickInput',
          description: {
            type: 'i18n',
            'zh-CN': '点击输入区域时触发',
            'en-US': 'Emitted when the input is clicked',
          },
          template:
            "onClickInput(extParams) {\n  // Emitted when the input is clicked\n  console.log('onClickInput', extParams)\n}",
        },
        {
          name: 'onClickLeftIcon',
          description: {
            type: 'i18n',
            'zh-CN': '点击左侧图标时触发',
            'en-US': 'Emitted when the left icon is clicked',
          },
          template:
            "onClickLeftIcon(extParams) {\n  // Emitted when the left icon is clicked\n  console.log('onClickLeftIcon', extParams)\n}",
        },
        {
          name: 'onClickRightIcon',
          description: {
            type: 'i18n',
            'zh-CN': '点击右侧图标时触发',
            'en-US': 'Emitted when the right icon is clicked',
          },
          template:
            "onClickRightIcon(extParams) {\n  // Emitted when the right icon is clicked\n  console.log('onClickRightIcon', extParams)\n}",
        },
        {
          name: 'onClear',
          description: {
            type: 'i18n',
            'zh-CN': '点击清除按钮后触发',
            'en-US': 'Emitted when the clear icon is clicked',
          },
          template:
            "onClear(extParams) {\n  // Emitted when the clear icon is clicked\n  console.log('onClear', extParams)\n}",
        },
        {
          name: 'onCancel',
          description: {
            type: 'i18n',
            'zh-CN': '点击取消按钮时触发',
            'en-US': 'Emitted when the cancel button is clicked',
          },
          template:
            "onCancel(extParams) {\n  // Emitted when the cancel button is clicked\n  console.log('onCancel', extParams)\n}",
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
        'zh-CN': '搜索',
        'en-US': 'Search',
      },
      screenshot: './screenshots/search.webp',
      schema: {
        componentName: 'VanSearch',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
