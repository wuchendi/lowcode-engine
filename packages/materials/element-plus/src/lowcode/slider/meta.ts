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
            'zh-CN': 'v-model',
            'en-US': 'Binding value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'binding value',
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
        defaultValue: 0,
      },
      {
        name: 'min',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'min',
            'en-US': 'Minimum value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'minimum value',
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
            'zh-CN': 'max',
            'en-US': 'Maximum value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'maximum value',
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
            'zh-CN': 'disabled',
            'en-US': 'Whether Slider is disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether Slider is disabled',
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
            'zh-CN': 'step',
            'en-US': 'Step size',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              "step size, can be a number or 'mark' ^(2.13.6) to restrict values to marks. When set to 'mark', the marks attribute must be set",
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
            'zh-CN': 'showInput',
            'en-US': 'showInput',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              "whether to display an input box, works when range is false and step is not 'mark'",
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
            'zh-CN': 'showInputControls',
            'en-US': 'showInputControls',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'whether to display control buttons when show-input is true',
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
            'zh-CN': 'size',
            'en-US': 'size',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'size of the slider wrapper, will not work in vertical mode',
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
            'zh-CN': 'inputSize',
            'en-US': 'inputSize',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'size of the input box, when set size, the default is the value of size',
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
            'zh-CN': 'showStops',
            'en-US': 'Whether to display breakpoints',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether to display breakpoints',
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
            'zh-CN': 'showTooltip',
            'en-US': 'showTooltip',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether to display tooltip value',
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
            'zh-CN': 'format to display tooltip value',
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
            'zh-CN': 'range',
            'en-US': 'range',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether to select a range',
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
            'zh-CN': 'vertical',
            'en-US': 'Vertical mode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'vertical mode',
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
            'zh-CN': 'height',
            'en-US': 'Slider height',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'slider height, required in vertical mode',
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
            'zh-CN': 'native aria-label attribute',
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
            'zh-CN': 'rangeStartLabel',
            'en-US': 'When range is true',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'when range is true, screen reader label for the start of the range',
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
            'zh-CN': 'rangeEndLabel',
            'en-US': 'When range is true',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'when range is true, screen reader label for the end of the range',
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
            'zh-CN':
              'format to display the aria-valuenow attribute for screen readers',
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
            'zh-CN': 'tooltipClass',
            'en-US': 'tooltipClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'custom class name for the tooltip',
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
            'zh-CN': 'placement',
            'en-US': 'Position of Tooltip',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'position of Tooltip',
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
            'zh-CN': 'marks',
            'en-US': 'Marks',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'marks, type of key must be number and must in closed interval [min, max], each mark can custom style',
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
            'zh-CN': 'validateEvent',
            'en-US': 'validateEvent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether to trigger form validation',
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
              'when slider tooltip inactive and persistent is false , tooltip will be destroyed. persistent always be false when show-tooltip  is false',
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
            'zh-CN':
              'triggers when the value changes (if the mouse is being dragged, this event only fires when the mouse is released)',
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
            'zh-CN':
              "triggers when the data changes (It'll be emitted in real time during sliding)",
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
