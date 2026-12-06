import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (slider); see https://antdv.com/components/slider-cn
const meta = {
  componentName: 'ASlider',
  title: {
    type: 'i18n',
    'zh-CN': '滑动输入条',
    'en-US': 'Slider',
  },
  description: {
    type: 'i18n',
    'zh-CN': '滑动型输入器，展示当前值和可选范围。',
    'en-US':
      'A Slider component for displaying current value and intervals in range.',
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
  docUrl: 'https://antdv.com/components/slider-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'autofocus',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自动获取焦点',
            'en-US': 'autofocus',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自动获取焦点',
            'en-US': 'get focus when component mounted',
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
            'zh-CN': '值为 true 时',
            'en-US': 'If true',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '值为 true 时，滑块为禁用状态',
            'en-US': 'If true, the slider will not be intractable.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'dots',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否只能拖拽到刻度上',
            'en-US': 'dots',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否只能拖拽到刻度上',
            'en-US': 'Whether the thumb can drag over tick only.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'included',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'marks 不为空对象时有效',
            'en-US': 'included',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'marks 不为空对象时有效，值为 true 时表示值为包含关系，false 表示并列',
            'en-US':
              'Make effect when marks not null, true means containment and false means coordinative',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'mark',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义刻度标记',
            'en-US': 'mark',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义刻度标记',
            'en-US': 'Custom tick mark of Slider,',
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
        name: 'marks',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '刻度标记',
            'en-US': 'Tick mark of Slider',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '刻度标记，key 的类型必须为 number 且取值在闭区间 \\[min, max] 内，每个标签可以单独设置样式',
            'en-US':
              'Tick mark of Slider, type of key must be number, and must in closed interval \\[min, max], each mark can declare its own style.',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'max',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '最大值',
            'en-US': 'max',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '最大值',
            'en-US': 'The maximum value the slider can slide to',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 100,
      },
      {
        name: 'min',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '最小值',
            'en-US': 'min',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '最小值',
            'en-US': 'The minimum value the slider can slide to.',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'range',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '双滑块模式',
            'en-US': 'Dual thumb mode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '双滑块模式',
            'en-US': 'dual thumb mode',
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
            'zh-CN': '反向坐标轴',
            'en-US': 'Reverse the component',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '反向坐标轴',
            'en-US': 'reverse the component',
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
            'en-US': 'step',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '步长，取值必须大于 0，并且可被 (max - min) 整除。当 marks 不为空对象时，可以设置 step 为 null，此时 Slider 的可选值仅有 marks 标出来的部分。',
            'en-US':
              'The granularity the slider can step through values. Must greater than 0, and be divided by (max - min) . When marks no null, step can be null.',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 1,
      },
      {
        name: 'v-model:value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前取值',
            'en-US': 'The value of slider',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '设置当前取值。当 range 为 false 时，使用 number，否则用 [number, number]',
            'en-US':
              'The value of slider. When range is false, use number, otherwise, use [number, number]',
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
        name: 'vertical',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '值为 true 时',
            'en-US': 'If true',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '值为 true 时，Slider 为垂直方向',
            'en-US': 'If true, the slider will be vertical.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'tipFormatter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tipFormatter',
            'en-US': 'tipFormatter',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'Slider 会把当前值传给 tipFormatter，并在 Tooltip 中显示 tipFormatter 的返回值，若为 null，则隐藏 Tooltip。',
            'en-US':
              'Slider will pass its value to tipFormatter, and display its value in Tooltip, and hide Tooltip when return value is null.',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
        defaultValue: 'IDENTITY',
      },
      {
        name: 'tooltipPlacement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Tooltip 展示位置',
            'en-US': 'Tooltip display position',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置 Tooltip 展示位置。参考 Tooltip。',
            'en-US': 'Set Tooltip display position. Ref Tooltip.',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'tooltipOpen',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '值为true时',
            'en-US': 'If true',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '值为true时，Tooltip 将会始终显示；否则始终不显示，哪怕在拖拽及移入时。',
            'en-US':
              'If true, Tooltip will show always, or it will not show anyway, even if dragging or hovering.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'getTooltipPopupContainer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Tooltip 渲染父节点',
            'en-US': 'getTooltipPopupContainer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Tooltip 渲染父节点，默认渲染到 body 上。',
            'en-US':
              'The DOM container of the Tooltip, the default behavior is to create a div element in body.',
          },
        },
        setter: 'FunctionSetter',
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
            'zh-CN':
              '当 Slider 的值发生改变时，会触发 change 事件，并把改变后的值作为参数传入。',
            'en-US':
              "Callback function that is fired when the user changes the slider's value.",
          },
          template:
            "onChange(extParams) {\n  // Callback function that is fired when the user changes the slider's value.\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onAfterChange',
          description: {
            type: 'i18n',
            'zh-CN': '与 mouseup 触发时机一致，把当前值作为参数传入。',
            'en-US': 'Fire when mouseup is fired.',
          },
          template:
            "onAfterChange(extParams) {\n  // Fire when mouseup is fired.\n  console.log('onAfterChange', extParams)\n}",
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
        'zh-CN': '滑动输入条',
        'en-US': 'Slider',
      },
      screenshot: './screenshots/slider.webp',
      schema: {
        componentName: 'ASlider',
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
