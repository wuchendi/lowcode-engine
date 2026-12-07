import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (slider); see https://ant.design/components/slider-cn
const meta = {
  componentName: 'Slider',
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
  docUrl: 'https://ant.design/components/slider-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'defaultValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '初始取值',
            'en-US': 'defaultValue',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '设置初始取值。当 range 为 false 时，使用 number，否则用 \\[number, number]',
            'en-US':
              'The default value of the slider. When range is false, use number, otherwise, use \\[number, number]',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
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
            'zh-CN':
              '值为 true 时，滑块为禁用状态。该属性也可以是一个数组，用于禁用 range 模式下特定的 handle，例如 [true, false, true] 会禁用第一个和第三个 handle。当任意 handle 被禁用时，editable 模式将自动禁用',
            'en-US':
              'If true, the slider will not be interactive. This prop can also be an array to disable specific handles in range mode, e.g. [true, false, true] disables first and third handles. When any rendered handle is disabled, editable mode will be disabled',
          },
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'keyboard',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'keyboard',
            'en-US': 'keyboard',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '支持使用键盘操作 handler',
            'en-US': 'Support using keyboard to move handlers',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
            'en-US': 'Whether the thumb can only be dragged to tick marks',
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
              'Takes effect when marks is not null. True means containment and false means coordinative',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'marks',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '刻度标记',
            'en-US': 'Tick marks of Slider',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '刻度标记，key 的类型必须为 number 且取值在闭区间 \\[min, max] 内，每个标签可以单独设置样式',
            'en-US':
              'Tick marks of Slider. The type of key must be number, and must be in closed interval \\[min, max]. Each mark can declare its own style',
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
            'en-US': 'The minimum value the slider can slide to',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'orientation',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '排列方向',
            'en-US': 'Orientation',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '排列方向',
            'en-US': 'Orientation',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'horizontal',
                value: 'horizontal',
              },
              {
                title: 'vertical',
                value: 'vertical',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'horizontal',
      },
      {
        name: 'range',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '双滑块模式',
            'en-US': 'range',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '双滑块模式',
            'en-US': 'Enable dual thumb mode for range selection',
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
            'en-US': 'Reverse the component',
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
              '步长，取值必须大于 0，并且可被 (max - min) 整除。当 marks 不为空对象时，可以设置 step 为 null，此时 Slider 的可选值仅有 marks、min 和 max',
            'en-US':
              'The granularity the slider can step through values. Must be greater than 0, and be divisible by (max - min). When step is null and marks exist, valid points will only be marks, min and max',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 1,
      },
      {
        name: 'tooltip',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Tooltip 相关属性',
            'en-US': 'The tooltip related props',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置 Tooltip 相关属性',
            'en-US': 'The tooltip related props',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前取值',
            'en-US': 'The value of slider',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '设置当前取值。当 range 为 false 时，使用 number，否则用 \\[number, number]',
            'en-US':
              'The value of slider. When range is false, use number, otherwise, use \\[number, number]',
          },
        },
        setter: 'NumberSetter',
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
            'zh-CN':
              '值为 true 时，Slider 为垂直方向。与 orientation 同时存在，以 orientation 优先',
            'en-US':
              'If true, the slider will be vertical. Simultaneously existing with orientation, orientation takes priority',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onChangeComplete',
          description: {
            type: 'i18n',
            'zh-CN': '与 mouseup 和 keyup 触发时机一致，把当前值作为参数传入',
            'en-US': 'Fire when mouseup or keyup is fired',
          },
          template:
            "onChangeComplete(...args) {\n  // Fire when mouseup or keyup is fired\n  console.log('onChangeComplete', ...args)\n}",
        },
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN':
              '当 Slider 的值发生改变时，会触发 onChange 事件，并把改变后的值作为参数传入',
            'en-US':
              "Callback function that is fired when the user changes the slider's value",
          },
          template:
            "onChange(...args) {\n  // Callback function that is fired when the user changes the slider's value\n  console.log('onChange', ...args)\n}",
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
        componentName: 'Slider',
        props: {
          defaultValue: 30,
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
