import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (steps); see https://1x.antdv.com/components/steps-cn/
const meta = {
  componentName: 'AStepsStep',
  title: {
    type: 'i18n',
    'zh-CN': '步骤条 Step',
    'en-US': 'Steps Step',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '导航',
    'en-US': 'Navigation',
  },
  docUrl: 'https://1x.antdv.com/components/steps-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'description',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '步骤的详情描述',
            'en-US': 'Description of the step',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '步骤的详情描述，可选',
            'en-US': 'description of the step, optional property',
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
            'zh-CN': '步骤图标的类型',
            'en-US': 'Icon of the step',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '步骤图标的类型，可选',
            'en-US': 'icon of the step, optional property',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd3',
              component: 'AIcon',
              nameProp: 'type',
            },
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'status',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定状态',
            'en-US': 'To specify the status',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '指定状态。当不配置该属性时，会使用 Steps 的 current 来自动指定状态。可选：wait process finish error',
            'en-US':
              'to specify the status. It will be automatically set by current of Steps if not configured. Optional values are: wait process finish error',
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
            'zh-CN': '标题',
            'en-US': 'Title of the step',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题',
            'en-US': 'title of the step',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'subTitle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '子标题',
            'en-US': 'Subtitle of the step',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '子标题',
            'en-US': 'Subtitle of the step',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁用点击',
            'en-US': 'Disable click',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁用点击',
            'en-US': 'Disable click',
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
      events: [],
      loop: true,
      condition: true,
    },
    component: {
      nestingRule: {
        parentWhitelist: ['ASteps'],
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
      screenshot: './screenshots/steps-step.webp',
      schema: {
        componentName: 'AStepsStep',
        props: {
          title: '步骤',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
