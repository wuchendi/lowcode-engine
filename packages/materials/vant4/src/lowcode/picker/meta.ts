import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (picker); see https://vant-ui.github.io/vant/#/zh-CN/picker
const meta = {
  componentName: 'VanPicker',
  title: {
    type: 'i18n',
    'zh-CN': '选择器',
    'en-US': 'Picker',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '提供多个选项集合供用户选择，支持单列选择、多列选择和级联选择，通常与弹出层组件配合使用。',
    'en-US': 'The picker component is usually used with Popup Component.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/picker',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前选中项对应的值',
            'en-US': 'Values of chosen option',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前选中项对应的值',
            'en-US': 'values of chosen option',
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
        name: 'columns',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '对象数组',
            'en-US': 'Columns data',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '对象数组，配置每一列显示的数据',
            'en-US': 'Columns data',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: {
                componentName: 'ObjectSetter',
                initialValue: {
                  type: 'JSFunction',
                  value:
                    '() => ({"text":"选项","value":Math.random().toString(36).slice(2, 8)})',
                },
                props: {
                  config: {
                    items: [
                      {
                        name: 'text',
                        title: {
                          type: 'i18n',
                          'zh-CN': '文本',
                          'en-US': 'Text',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                      {
                        name: 'value',
                        title: {
                          type: 'i18n',
                          'zh-CN': '值',
                          'en-US': 'Value',
                        },
                        setter: [
                          {
                            componentName: 'StringSetter',
                          },
                          {
                            componentName: 'NumberSetter',
                          },
                        ],
                        isRequired: true,
                      },
                      {
                        name: 'disabled',
                        title: {
                          type: 'i18n',
                          'zh-CN': '是否禁用',
                          'en-US': 'Disabled',
                        },
                        setter: 'BoolSetter',
                      },
                    ],
                  },
                },
              },
              childrenKey: 'children',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'columnsFieldNames',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'columnsFieldNames',
            'en-US': 'Custom columns field',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 columns 结构中的字段',
            'en-US': 'custom columns field',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '顶部栏标题',
            'en-US': 'Toolbar title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '顶部栏标题',
            'en-US': 'Toolbar title',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'confirmButtonText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '确认按钮文字',
            'en-US': 'Text of confirm button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '确认按钮文字，设置为空字符串可以隐藏按钮',
            'en-US':
              'Text of confirm button, setting it as an empty string can hide the button',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'cancelButtonText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '取消按钮文字',
            'en-US': 'Text of cancel button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '取消按钮文字，设置为空字符串可以隐藏按钮',
            'en-US':
              'Text of cancel button, setting it as an empty string can hide the button',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'toolbarPosition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '顶部栏位置',
            'en-US': 'Toolbar position',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '顶部栏位置，可选值为 bottom',
            'en-US': 'Toolbar position, cat be set to bottom',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'top',
      },
      {
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示加载状态',
            'en-US': 'loading',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示加载状态',
            'en-US': 'Whether to show loading prompt',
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
            'zh-CN': '是否为只读状态',
            'en-US': 'Whether to be readonly',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为只读状态，只读状态下无法切换选项',
            'en-US': 'Whether to be readonly',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'showToolbar',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示顶部栏',
            'en-US': 'Whether to show toolbar',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示顶部栏',
            'en-US': 'Whether to show toolbar',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'allowHtml',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'allowHtml',
            'en-US': 'allowHtml',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否允许选项内容中渲染 HTML',
            'en-US': 'Whether to allow HTML in option text',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'optionHeight',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选项高度',
            'en-US': 'Option height',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选项高度，支持 px vw vh rem 单位，默认 px',
            'en-US': 'Option height, supports px vw vh rem unit, default px',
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
        defaultValue: '44',
      },
      {
        name: 'visibleOptionNum',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '可见的选项个数',
            'en-US': 'Count of visible columns',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可见的选项个数',
            'en-US': 'Count of visible columns',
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
        defaultValue: '6',
      },
      {
        name: 'swipeDuration',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '快速滑动时惯性滚动的时长',
            'en-US': 'swipeDuration',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '快速滑动时惯性滚动的时长，单位 ms',
            'en-US': 'Duration of the momentum animation, unit ms',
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
        defaultValue: '1000',
      },
      {
        name: 'toolbar',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义整个顶部栏的内容',
            'en-US': 'Custom toolbar content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义整个顶部栏的内容',
            'en-US': 'Custom toolbar content',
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
        name: 'confirm',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义确认按钮内容',
            'en-US': 'Custom confirm button text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义确认按钮内容',
            'en-US': 'Custom confirm button text',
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
        name: 'cancel',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义取消按钮内容',
            'en-US': 'Custom cancel button text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义取消按钮内容',
            'en-US': 'Custom cancel button text',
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
        name: 'option',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义选项内容',
            'en-US': 'Custom option content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义选项内容',
            'en-US': 'Custom option content',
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
        name: 'columns-top',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义选项上方内容',
            'en-US': 'Custom content above columns',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义选项上方内容',
            'en-US': 'Custom content above columns',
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
        name: 'columns-bottom',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义选项下方内容',
            'en-US': 'Custom content below columns',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义选项下方内容',
            'en-US': 'Custom content below columns',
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
        name: 'empty',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义空状态内容',
            'en-US': 'Custom empty content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义空状态内容',
            'en-US': 'Custom empty content',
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
          name: 'onConfirm',
          description: {
            type: 'i18n',
            'zh-CN': '点击完成按钮时触发',
            'en-US': 'Emitted when the confirm button is clicked',
          },
          template:
            "onConfirm(extParams) {\n  // Emitted when the confirm button is clicked\n  console.log('onConfirm', extParams)\n}",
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
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '选中的选项改变时触发',
            'en-US': 'Emitted when current selected option is changed',
          },
          template:
            "onChange(extParams) {\n  // Emitted when current selected option is changed\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onClickOption',
          description: {
            type: 'i18n',
            'zh-CN': '点击选项时触发',
            'en-US': 'Emitted when an option is clicked',
          },
          template:
            "onClickOption(extParams) {\n  // Emitted when an option is clicked\n  console.log('onClickOption', extParams)\n}",
        },
        {
          name: 'onScrollInto',
          description: {
            type: 'i18n',
            'zh-CN': '当用户通过点击或拖拽让一个选项滚动到中间的选择区域时触发',
            'en-US':
              'Emitted when an option is scrolled into the middle selection area by clicking or dragging',
          },
          template:
            "onScrollInto(extParams) {\n  // Emitted when an option is scrolled into the middle selection area by clicking or dragging\n  console.log('onScrollInto', extParams)\n}",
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
        'zh-CN': '选择器',
        'en-US': 'Picker',
      },
      screenshot: './screenshots/picker.webp',
      schema: {
        componentName: 'VanPicker',
        props: {
          title: '选择器',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
