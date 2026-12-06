import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (switch-cell); see https://vant-ui.github.io/vant/v2/#/zh-CN/switch-cell
const meta = {
  componentName: 'VanSwitchCell',
  title: {
    type: 'i18n',
    'zh-CN': '开关单元格',
    'en-US': 'SwitchCell',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '废弃',
    'en-US': 'Deprecated',
  },
  docUrl: 'https://vant-ui.github.io/vant/v2/#/zh-CN/switch-cell',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '开关状态',
            'en-US': 'v-model',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '开关状态',
            'en-US': 'on-off state of the switch',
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
            'zh-CN': '左侧标题',
            'en-US': 'The left side title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '左侧标题',
            'en-US': 'the left side title',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'border',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示单元格内边框',
            'en-US': 'border',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示单元格内边框',
            'en-US': 'whether to show cell border',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'cellSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '单元格大小',
            'en-US': 'cellSize',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '单元格大小，可选值为 large',
            'en-US': 'Cell size，can be set to large',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为加载状态',
            'en-US': 'Whether switch is loading',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为加载状态',
            'en-US': 'whether switch is loading',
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
            'zh-CN': '是否为禁用状态',
            'en-US': 'Whether to disable switch',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为禁用状态',
            'en-US': 'whether to disable switch',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '开关尺寸',
            'en-US': 'Size of switch',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '开关尺寸',
            'en-US': 'Size of switch',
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
        defaultValue: '24px',
      },
      {
        name: 'activeColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '开关时的背景色',
            'en-US': 'activeColor',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '开关时的背景色',
            'en-US': 'Background of switch color when active',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#1989fa',
      },
      {
        name: 'inactiveColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '开关时的背景色',
            'en-US': 'inactiveColor',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '开关时的背景色',
            'en-US': 'Background of switch color when inactive',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: 'white',
      },
      {
        name: 'activeValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '打开时的值',
            'en-US': 'Value when active',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '打开时的值',
            'en-US': 'Value when active',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'inactiveValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '关闭时的值',
            'en-US': 'Value when inactive',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '关闭时的值',
            'en-US': 'Value when inactive',
          },
        },
        setter: 'StringSetter',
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
            'zh-CN': '开关状态切换回调',
            'en-US': 'Emitted when the on-off state is changed',
          },
          template:
            "onChange(extParams) {\n  // Emitted when the on-off state is changed\n  console.log('onChange', extParams)\n}",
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
        'zh-CN': '开关单元格',
        'en-US': 'SwitchCell',
      },
      screenshot: './screenshots/switch-cell.webp',
      schema: {
        componentName: 'VanSwitchCell',
        props: {
          title: '开关单元格',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
