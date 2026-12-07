import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (slider); see https://element-plus.org/zh-CN/component/slider.html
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
  docUrl: 'https://element-plus.org/zh-CN/component/slider.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选中项绑定值',
            'en-US': 'Binding value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选中项绑定值',
            'en-US': 'binding value',
          },
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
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
            'zh-CN':
              '步长，可以是数字或 &#39;mark&#39; 2.13.6，用于将值限制为刻度。 当设置为 &#39;mark&#39; 时，必须设置 marks 属性。',
            'en-US':
              "step size, can be a number or 'mark' ^(2.13.6) to restrict values to marks. When set to 'mark', the marks attribute must be set",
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
        name: 'showInput',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示输入框',
            'en-US': 'showInput',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否显示输入框，仅在 range 为 false 且 step 不为 &#39;mark&#39; 时生效。',
            'en-US':
              "whether to display an input box, works when range is false and step is not 'mark'",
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
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'slider 包装器的大小',
            'en-US': 'size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'slider 包装器的大小，垂直模式下该属性不可用',
            'en-US':
              'size of the slider wrapper, will not work in vertical mode',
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
        defaultValue: 'default',
      },
      {
        name: 'inputSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框的大小',
            'en-US': 'inputSize',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框的大小，如果设置了 size 属性，默认值自动取 size',
            'en-US':
              'size of the input box, when set size, the default is the value of size',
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
        defaultValue: 'default',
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
            'zh-CN': '是否显示提示信息',
            'en-US': 'showTooltip',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示提示信息',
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
            'zh-CN': '格式化提示信息',
            'en-US': 'formatTooltip',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '格式化提示信息',
            'en-US': 'format to display tooltip value',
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
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'range',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启选择范围',
            'en-US': 'range',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启选择范围',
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
            'zh-CN': '垂直模式',
            'en-US': 'Vertical mode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '垂直模式',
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
            'zh-CN': '滑块高度',
            'en-US': 'Slider height',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '滑块高度，垂直模式必填',
            'en-US': 'slider height, required in vertical mode',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'ariaLabel',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'ariaLabel',
            'en-US': 'Native aria-label attribute',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生 aria-label属性',
            'en-US': 'native aria-label attribute',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'rangeStartLabel',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当 range 为true时',
            'en-US': 'When range is true',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当 range 为true时，屏幕阅读器标签开始的标记',
            'en-US':
              'when range is true, screen reader label for the start of the range',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'rangeEndLabel',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当 range 为true时',
            'en-US': 'When range is true',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当 range 为true时，屏幕阅读器标签结尾的标记',
            'en-US':
              'when range is true, screen reader label for the end of the range',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'formatValueText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'formatValueText',
            'en-US': 'formatValueText',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '显示屏幕阅读器的 aria-valuenow 属性的格式',
            'en-US':
              'format to display the aria-valuenow attribute for screen readers',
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
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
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
        name: 'placement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Tooltip 出现的位置',
            'en-US': 'Position of Tooltip',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Tooltip 出现的位置',
            'en-US': 'position of Tooltip',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'top',
                value: 'top',
              },
              {
                title: 'top-start',
                value: 'top-start',
              },
              {
                title: 'top-end',
                value: 'top-end',
              },
              {
                title: 'bottom',
                value: 'bottom',
              },
              {
                title: 'bottom-start',
                value: 'bottom-start',
              },
              {
                title: 'bottom-end',
                value: 'bottom-end',
              },
              {
                title: 'left',
                value: 'left',
              },
              {
                title: 'left-start',
                value: 'left-start',
              },
              {
                title: 'left-end',
                value: 'left-end',
              },
              {
                title: 'right',
                value: 'right',
              },
              {
                title: 'right-start',
                value: 'right-start',
              },
              {
                title: 'right-end',
                value: 'right-end',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'top',
      },
      {
        name: 'marks',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标记',
            'en-US': 'Marks',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '标记， key 的类型必须为 number 且取值在闭区间 [min, max] 内，每个标记可以单独设置样式',
            'en-US':
              'marks, type of key must be number and must in closed interval [min, max], each mark can custom style',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'validateEvent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入时是否触发表单的校验',
            'en-US': 'validateEvent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入时是否触发表单的校验',
            'en-US': 'whether to trigger form validation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'persistent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'persistent',
            'en-US': 'persistent',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '当 slider 的 tooltip 处于非活动状态且 persistent 为 false 时，tooltip 将被销毁。当 show-tooltip 为 false 时，persistent 将始终为 false。',
            'en-US':
              'when slider tooltip inactive and persistent is false , tooltip will be destroyed. persistent always be false when show-tooltip  is false',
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
            'zh-CN': '值改变时触发（使用鼠标拖曳时，只在松开鼠标后触发）',
            'en-US':
              'triggers when the value changes (if the mouse is being dragged, this event only fires when the mouse is released)',
          },
          template:
            "onChange(...args, extParams) {\n  // triggers when the value changes (if the mouse is being dragged, this event only fires when the mouse is released)\n  console.log('onChange', ...args)\n}",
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
            "onInput(...args, extParams) {\n  // triggers when the data changes (It'll be emitted in real time during sliding)\n  console.log('onInput', ...args)\n}",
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
