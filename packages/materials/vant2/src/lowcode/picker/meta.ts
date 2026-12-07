import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (picker); see https://vant-ui.github.io/vant/v2/#/zh-CN/picker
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
      '提供多个选项集合供用户选择，支持单列选择和多列级联，通常与弹出层组件配合使用。',
    'en-US': 'The Picker component is usually used with Popup Component.',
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
  docUrl: 'https://vant-ui.github.io/vant/v2/#/zh-CN/picker',
  devMode: 'proCode',
  configure: {
    props: [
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
                  values: ['选项一', '选项二'],
                  defaultIndex: 0,
                },
                props: {
                  config: {
                    items: [
                      {
                        name: 'values',
                        title: {
                          type: 'i18n',
                          'zh-CN': '选项',
                          'en-US': 'Values',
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
                        isRequired: true,
                      },
                      {
                        name: 'defaultIndex',
                        title: {
                          type: 'i18n',
                          'zh-CN': '默认选中项的索引',
                          'en-US': 'Default index',
                        },
                        setter: 'NumberSetter',
                      },
                    ],
                  },
                },
              },
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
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
            'zh-CN': '确认按钮文字',
            'en-US': 'Text of confirm button',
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
            'zh-CN': '取消按钮文字',
            'en-US': 'Text of cancel button',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'valueKey',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选项对象中',
            'en-US': 'Key of option text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选项对象中，选项文字对应的键名',
            'en-US': 'Key of option text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'text',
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
            'zh-CN': '顶部栏位置，可选值为bottom',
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
        defaultValue: false,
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
        defaultValue: true,
      },
      {
        name: 'defaultIndex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '单列选择时',
            'en-US': 'defaultIndex',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '单列选择时，默认选中项的索引',
            'en-US': 'Default value index of single column picker',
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
        defaultValue: '0',
      },
      {
        name: 'itemHeight',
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
        name: 'visibleItemCount',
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
            'en-US': 'Duration of the momentum animation，unit ms',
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
            'en-US': 'Emitted when click confirm button',
          },
          template:
            "onConfirm(extParams) {\n  // Emitted when click confirm button\n  console.log('onConfirm', extParams)\n}",
        },
        {
          name: 'onCancel',
          description: {
            type: 'i18n',
            'zh-CN': '点击取消按钮时触发',
            'en-US': 'Emitted when click cancel button',
          },
          template:
            "onCancel(extParams) {\n  // Emitted when click cancel button\n  console.log('onCancel', extParams)\n}",
        },
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '选项改变时触发',
            'en-US': 'Emitted when current option changed',
          },
          template:
            "onChange(extParams) {\n  // Emitted when current option changed\n  console.log('onChange', extParams)\n}",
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
