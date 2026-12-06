import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (input-number); see https://antdv.com/components/input-number-cn
const meta = {
  componentName: 'AInputNumber',
  title: {
    type: 'i18n',
    'zh-CN': '数字输入框',
    'en-US': 'InputNumber',
  },
  description: {
    type: 'i18n',
    'zh-CN': '通过鼠标或键盘，输入范围内的数值。',
    'en-US': 'Enter a number within certain range with the mouse or keyboard.',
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
  docUrl: 'https://antdv.com/components/input-number-cn',
  devMode: 'proCode',
  configure: {
    props: [],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '变化回调',
            'en-US': 'The callback triggered when the value is changed.',
          },
          template:
            "onChange(extParams) {\n  // The callback triggered when the value is changed.\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onPressEnter',
          description: {
            type: 'i18n',
            'zh-CN': '按下回车的回调',
            'en-US':
              'The callback function that is triggered when Enter key is pressed.',
          },
          template:
            "onPressEnter(extParams) {\n  // The callback function that is triggered when Enter key is pressed.\n  console.log('onPressEnter', extParams)\n}",
        },
        {
          name: 'onStep',
          description: {
            type: 'i18n',
            'zh-CN': '点击上下箭头的回调',
            'en-US':
              'The callback function that is triggered when click up or down buttons',
          },
          template:
            "onStep(extParams) {\n  // The callback function that is triggered when click up or down buttons\n  console.log('onStep', extParams)\n}",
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
        'zh-CN': '数字输入框',
        'en-US': 'InputNumber',
      },
      screenshot: './screenshots/input-number.webp',
      schema: {
        componentName: 'AInputNumber',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
