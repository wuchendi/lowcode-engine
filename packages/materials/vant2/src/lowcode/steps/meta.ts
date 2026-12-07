import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (steps); see https://vant-ui.github.io/vant/v2/#/zh-CN/steps
const meta = {
  componentName: 'VanSteps',
  title: {
    type: 'i18n',
    'zh-CN': '步骤条',
    'en-US': 'Steps',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '用于展示操作流程的各个环节，让用户了解当前的操作在整体流程中的位置。',
    'en-US': 'Steps',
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
  docUrl: 'https://vant-ui.github.io/vant/v2/#/zh-CN/steps',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'active',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前步骤',
            'en-US': 'Active step',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前步骤',
            'en-US': 'Active step',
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
        defaultValue: '0',
      },
      {
        name: 'direction',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '显示方向',
            'en-US': 'direction',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '显示方向，可选值为 vertical',
            'en-US': 'Can be set to vertical',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'horizontal',
      },
      {
        name: 'activeColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '激活状态颜色',
            'en-US': 'Active step color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '激活状态颜色',
            'en-US': 'Active step color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#07c160',
      },
      {
        name: 'inactiveColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '未激活状态颜色',
            'en-US': 'Inactive step color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '未激活状态颜色',
            'en-US': 'Inactive step color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#969799',
      },
      {
        name: 'activeIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '激活状态底部图标',
            'en-US': 'Active icon name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '激活状态底部图标，可选值见 Icon 组件',
            'en-US': 'Active icon name',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'vant',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 'checked',
      },
      {
        name: 'inactiveIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '未激活状态底部图标',
            'en-US': 'Inactive icon name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '未激活状态底部图标，可选值见 Icon 组件',
            'en-US': 'Inactive icon name',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'vant',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'finishIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '已完成步骤对应的底部图标',
            'en-US': 'Finish icon name',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '已完成步骤对应的底部图标，优先级高于 inactive-icon，可选值见 Icon 组件',
            'en-US': 'Finish icon name',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'vant',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'iconPrefix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标类名前缀',
            'en-US': 'Icon className prefix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标类名前缀，同 Icon 组件的 class-prefix 属性',
            'en-US': 'Icon className prefix',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'van-icon',
      },
      {
        name: 'center',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否进行居中对齐',
            'en-US': 'center',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否进行居中对齐，仅在竖向展示时有效',
            'en-US': 'Whether to center content when direction is vertical',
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
          name: 'onClick-step',
          description: {
            type: 'i18n',
            'zh-CN': '点击步骤的标题或图标时触发',
            'en-US': "Emitted when a step's title or icon is clicked",
          },
          template:
            "onClickStep(extParams) {\n  // Emitted when a step's title or icon is clicked\n  console.log('onClickStep', extParams)\n}",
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
        componentName: 'VanSteps',
        props: {
          active: 1,
        },
        children: [
          {
            componentName: 'VanStep',
            props: {},
            children: '步骤一',
          },
          {
            componentName: 'VanStep',
            props: {},
            children: '步骤二',
          },
          {
            componentName: 'VanStep',
            props: {},
            children: '步骤三',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
