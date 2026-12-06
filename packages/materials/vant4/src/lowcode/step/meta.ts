import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (steps); see https://vant-ui.github.io/vant/#/zh-CN/steps
const meta = {
  componentName: 'VanStep',
  title: {
    type: 'i18n',
    'zh-CN': '步骤条 Step',
    'en-US': 'Steps Step',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '展示组件',
    'en-US': 'Display Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/steps',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'active-icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义激活状态图标',
            'en-US': 'Custom active icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义激活状态图标',
            'en-US': 'Custom active icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'vant',
              component: 'VanIcon',
              nameProp: 'name',
            },
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
      },
      {
        name: 'inactive-icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义未激活状态图标',
            'en-US': 'Custom inactive icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义未激活状态图标',
            'en-US': 'Custom inactive icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'vant',
              component: 'VanIcon',
              nameProp: 'name',
            },
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
      },
      {
        name: 'finish-icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'finish-icon',
            'en-US': 'Custom finish icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义已完成步骤对应的底部图标，优先级高于 inactive-icon',
            'en-US': 'Custom finish icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'vant',
              component: 'VanIcon',
              nameProp: 'name',
            },
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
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
      isContainer: true,
      nestingRule: {
        parentWhitelist: ['VanSteps'],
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
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'VanStep',
        props: {},
        children: '步骤条',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
