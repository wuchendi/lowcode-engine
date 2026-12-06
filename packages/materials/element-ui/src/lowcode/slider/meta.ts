import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (slider); see https://element.eleme.cn/#/zh-CN/component/slider
const meta = {
  componentName: 'ElSlider',
  title: {
    type: 'i18n',
    'zh-CN': '滑块',
    'en-US': 'Slider',
  },
  description: {
    type: 'i18n',
    'zh-CN': '通过拖动滑块在一个固定区间内进行选择',
    'en-US': 'Drag the slider within a fixed range.',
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/slider',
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
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'min',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '最小值',
            'en-US': 'Minimum value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '最小值',
            'en-US': 'minimum value',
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
            'en-US': 'Maximum value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '最大值',
            'en-US': 'maximum value',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 100,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'Whether Slider is disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'whether Slider is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
            'en-US': 'step size',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 1,
      },
      {
        name: 'showInput',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示输入框',
            'en-US': 'showInput',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示输入框，仅在非范围选择时有效',
            'en-US':
              'whether to display an input box, works when range is false',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'showInputControls',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '在显示输入框的情况下',
            'en-US': 'showInputControls',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '在显示输入框的情况下，是否显示输入框的控制按钮',
            'en-US':
              'whether to display control buttons when show-input is true',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'inputSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框的尺寸',
            'en-US': 'inputSize',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框的尺寸',
            'en-US': 'size of the input box',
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
        defaultValue: 'small',
      },
      {
        name: 'showStops',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示间断点',
            'en-US': 'Whether to display breakpoints',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示间断点',
            'en-US': 'whether to display breakpoints',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'showTooltip',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示 tooltip',
            'en-US': 'showTooltip',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示 tooltip',
            'en-US': 'whether to display tooltip value',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'formatTooltip',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'formatTooltip',
            'en-US': 'formatTooltip',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '格式化 tooltip message',
            'en-US': 'format to display tooltip value',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'range',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为范围选择',
            'en-US': 'range',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为范围选择',
            'en-US': 'whether to select a range',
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
            'zh-CN': '是否竖向模式',
            'en-US': 'Vertical mode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否竖向模式',
            'en-US': 'vertical mode',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'height',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Slider 高度',
            'en-US': 'Slider height',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Slider 高度，竖向模式时必填',
            'en-US': 'Slider height, required in vertical mode',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'label',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '屏幕阅读器标签',
            'en-US': 'Label for screen reader',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '屏幕阅读器标签',
            'en-US': 'label for screen reader',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'debounce',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入时的去抖延迟',
            'en-US': 'Debounce delay when typing',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入时的去抖延迟，毫秒，仅在show-input等于true时有效',
            'en-US':
              'debounce delay when typing, in milliseconds, works when show-input is true',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 300,
      },
      {
        name: 'tooltipClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tooltip 的自定义类名',
            'en-US': 'tooltipClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'tooltip 的自定义类名',
            'en-US': 'custom class name for the tooltip',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'marks',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标记',
            'en-US': 'marks',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '标记， key 的类型必须为 number 且取值在闭区间 [min, max] 内，每个标记可以单独设置样式',
            'en-US':
              'marks， type of key must be number and must in closed interval [min, max], each mark can custom style',
          },
        },
        setter: 'JsonSetter',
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
            'zh-CN': '值改变时触发（使用鼠标拖曳时，只在松开鼠标后触发）',
            'en-US':
              'triggers when the value changes (if the mouse is being dragged, this event only fires when the mouse is released)',
          },
          template:
            "onChange(extParams) {\n  // triggers when the value changes (if the mouse is being dragged, this event only fires when the mouse is released)\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onInput',
          description: {
            type: 'i18n',
            'zh-CN': '数据改变时触发（使用鼠标拖曳时，活动过程实时触发）',
            'en-US':
              "triggers when the data changes (It'll be emitted in real time during sliding)",
          },
          template:
            "onInput(extParams) {\n  // triggers when the data changes (It'll be emitted in real time during sliding)\n  console.log('onInput', extParams)\n}",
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
        componentName: 'ElSlider',
        props: {
          style: {
            width: '200px',
          },
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
