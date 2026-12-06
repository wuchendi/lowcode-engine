import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (area); see https://vant-ui.github.io/vant/#/zh-CN/area
const meta = {
  componentName: 'VanArea',
  title: {
    type: 'i18n',
    'zh-CN': '省市区选择',
    'en-US': 'Area',
  },
  description: {
    type: 'i18n',
    'zh-CN': '省市区三级联动选择，通常与弹出层组件配合使用。',
    'en-US':
      'A three-level linkage selection of provinces and cities, usually used in conjunction with Popup component.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '业务组件',
    'en-US': 'Business Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/area',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前选中项对应的地区码',
            'en-US': 'v-model',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前选中项对应的地区码',
            'en-US': 'the code of selected area',
          },
        },
        setter: 'StringSetter',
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
        name: 'areaList',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '省市区数据',
            'en-US': 'Area list data',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '省市区数据，格式见下方',
            'en-US': 'Area list data',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'columnsPlaceholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列占位提示文字',
            'en-US': 'Placeholder of columns',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列占位提示文字',
            'en-US': 'Placeholder of columns',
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
        name: 'columnsNum',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '显示列数',
            'en-US': 'Level of picker',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '显示列数，3-省市区，2-省市，1-省',
            'en-US': 'Level of picker',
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
        defaultValue: '3',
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
            'zh-CN': '选项改变时触发',
            'en-US': 'Emitted when current option is changed',
          },
          template:
            "onChange(extParams) {\n  // Emitted when current option is changed\n  console.log('onChange', extParams)\n}",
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
        'zh-CN': '省市区选择',
        'en-US': 'Area',
      },
      screenshot: './screenshots/area.webp',
      schema: {
        componentName: 'VanArea',
        props: {
          title: '省市区选择',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
