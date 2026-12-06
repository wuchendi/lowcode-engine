import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (slider); see https://vant-ui.github.io/vant/#/zh-CN/slider
const meta = {
  componentName: 'VanSlider',
  title: {
    type: 'i18n',
    'zh-CN': '滑块',
    'en-US': 'Slider',
  },
  description: {
    type: 'i18n',
    'zh-CN': '滑动输入条，用于在给定的范围内选择一个值。',
    'en-US': 'Used to select a value within a given range.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/slider',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前进度百分比',
            'en-US': 'Current value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前进度百分比，在双滑块模式下为数组格式',
            'en-US': 'Current value',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'max',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '最大值',
            'en-US': 'Max value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '最大值',
            'en-US': 'Max value',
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
        defaultValue: '100',
      },
      {
        name: 'min',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '最小值',
            'en-US': 'Min value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '最小值',
            'en-US': 'Min value',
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
        name: 'step',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '步长',
            'en-US': 'Step size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '步长',
            'en-US': 'Step size',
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
        defaultValue: '1',
      },
      {
        name: 'barHeight',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '进度条高度',
            'en-US': 'Height of bar',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '进度条高度，默认单位为 px',
            'en-US': 'Height of bar',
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
        defaultValue: '2px',
      },
      {
        name: 'buttonSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '滑块按钮大小',
            'en-US': 'Button size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '滑块按钮大小，默认单位为 px',
            'en-US': 'Button size',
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
        defaultValue: '24px',
      },
      {
        name: 'activeColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '进度条激活态颜色',
            'en-US': 'Active color of bar',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '进度条激活态颜色',
            'en-US': 'Active color of bar',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#1989fa',
      },
      {
        name: 'inactiveColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '进度条非激活态颜色',
            'en-US': 'Inactive color of bar',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '进度条非激活态颜色',
            'en-US': 'Inactive color of bar',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#e5e5e5',
      },
      {
        name: 'range',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启双滑块模式',
            'en-US': 'range',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启双滑块模式',
            'en-US': 'Whether to enable dual thumb mode',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'reverse',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否将进度条反转',
            'en-US': 'Whether to reverse slider',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否将进度条反转',
            'en-US': 'Whether to reverse slider',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用滑块',
            'en-US': 'Whether to disable slider',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用滑块',
            'en-US': 'Whether to disable slider',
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
            'zh-CN': '是否为只读状态，只读状态下无法修改滑块的值',
            'en-US': 'Whether to be readonly',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'vertical',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否垂直展示',
            'en-US': 'vertical',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否垂直展示',
            'en-US': 'Whether to display slider vertically',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'button',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义滑块按钮',
            'en-US': 'Custom button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义滑块按钮',
            'en-US': 'Custom button',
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
        name: 'left-button',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义左侧滑块按钮',
            'en-US': 'left-button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义左侧滑块按钮（双滑块模式下）',
            'en-US': 'Custom left button in range mode',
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
        name: 'right-button',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义右侧滑块按钮',
            'en-US': 'right-button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义右侧滑块按钮（双滑块模式下）',
            'en-US': 'Custom right button in range mode',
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
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '进度变化且结束拖动后触发',
            'en-US': 'Emitted after value changed',
          },
          template:
            "onChange(extParams) {\n  // Emitted after value changed\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onDragStart',
          description: {
            type: 'i18n',
            'zh-CN': '开始拖动时触发',
            'en-US': 'Emitted when start dragging',
          },
          template:
            "onDragStart(extParams) {\n  // Emitted when start dragging\n  console.log('onDragStart', extParams)\n}",
        },
        {
          name: 'onDragEnd',
          description: {
            type: 'i18n',
            'zh-CN': '结束拖动时触发',
            'en-US': 'Emitted when end dragging',
          },
          template:
            "onDragEnd(extParams) {\n  // Emitted when end dragging\n  console.log('onDragEnd', extParams)\n}",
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
        'zh-CN': '滑块',
        'en-US': 'Slider',
      },
      screenshot: './screenshots/slider.webp',
      schema: {
        componentName: 'VanSlider',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
