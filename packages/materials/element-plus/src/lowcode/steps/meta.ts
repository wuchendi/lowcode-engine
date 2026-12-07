import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (steps); see https://element-plus.org/zh-CN/component/steps.html
const meta = {
  componentName: 'ElSteps',
  title: {
    type: 'i18n',
    'zh-CN': '步骤条',
    'en-US': 'Steps',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '引导用户按照流程完成任务的分步导航条，可根据实际应用场景设定步骤，步骤不得少于 2 步。',
    'en-US':
      "Guide the user to complete tasks in accordance with the process. Its steps can be set according to the actual application scenario and the number of the steps can't be less than 2.",
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '导航组件',
    'en-US': 'Navigation',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/steps.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'space',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '每个 step 的间距',
            'en-US': 'space',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '每个 step 的间距，不填写将自适应间距。支持百分比。',
            'en-US':
              'the spacing of each step, will be responsive if omitted. Supports percentage.',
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
      },
      {
        name: 'direction',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '显示方向',
            'en-US': 'Display direction',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '显示方向',
            'en-US': 'display direction',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'vertical',
                value: 'vertical',
              },
              {
                title: 'horizontal',
                value: 'horizontal',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'horizontal',
      },
      {
        name: 'active',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前激活步骤',
            'en-US': 'Current activation step',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置当前激活步骤',
            'en-US': 'current activation step',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'processStatus',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前步骤的状态',
            'en-US': 'Status of current step',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置当前步骤的状态',
            'en-US': 'status of current step',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'wait',
                value: 'wait',
              },
              {
                title: 'process',
                value: 'process',
              },
              {
                title: 'finish',
                value: 'finish',
              },
              {
                title: 'error',
                value: 'error',
              },
              {
                title: 'success',
                value: 'success',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'process',
      },
      {
        name: 'finishStatus',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '结束步骤的状态',
            'en-US': 'Status of end step',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置结束步骤的状态',
            'en-US': 'status of end step',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'wait',
                value: 'wait',
              },
              {
                title: 'process',
                value: 'process',
              },
              {
                title: 'finish',
                value: 'finish',
              },
              {
                title: 'error',
                value: 'error',
              },
              {
                title: 'success',
                value: 'success',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'finish',
      },
      {
        name: 'alignCenter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '进行居中对齐',
            'en-US': 'Center title and description',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '进行居中对齐',
            'en-US': 'center title and description',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'simple',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否应用简洁风格',
            'en-US': 'simple',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否应用简洁风格',
            'en-US': 'whether to apply simple theme',
          },
        },
        setter: 'BoolSetter',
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
            'zh-CN': '当活动步骤发生变化时触发',
            'en-US': 'triggers when the active step changes',
          },
          template:
            "onChange(extParams) {\n  // triggers when the active step changes\n  console.log('onChange', extParams)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '步骤条',
        'en-US': 'Steps',
      },
      screenshot: './screenshots/steps.webp',
      schema: {
        componentName: 'ElSteps',
        props: {
          active: 1,
        },
        children: [
          {
            componentName: 'ElStep',
            props: {
              title: '步骤一',
            },
          },
          {
            componentName: 'ElStep',
            props: {
              title: '步骤二',
            },
          },
          {
            componentName: 'ElStep',
            props: {
              title: '步骤三',
            },
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
