import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (steps); see https://element.eleme.cn/#/zh-CN/component/steps
const meta = {
  componentName: 'ElStep',
  title: {
    type: 'i18n',
    'zh-CN': '步骤条 Step',
    'en-US': 'Steps Step',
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/steps',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标题',
            'en-US': 'Step title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题',
            'en-US': 'step title',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'description',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '描述性文字',
            'en-US': 'Step description',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '描述性文字',
            'en-US': 'step description',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标',
            'en-US': 'Step icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标',
            'en-US': 'step icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element',
            },
          },
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
        supportVariable: true,
      },
      {
        name: 'status',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前步骤的状态',
            'en-US': 'Current status',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置当前步骤的状态，不设置则根据 steps 确定状态',
            'en-US':
              'current status. It will be automatically set by Steps if not configured.',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [],
      loop: true,
      condition: true,
    },
    component: {
      nestingRule: {
        parentWhitelist: ['ElSteps'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '步骤条 Step',
        'en-US': 'Steps Step',
      },
      screenshot: './screenshots/step.webp',
      schema: {
        componentName: 'ElStep',
        props: {
          title: '步骤',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
