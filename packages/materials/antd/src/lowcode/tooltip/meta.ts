import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (tooltip); see https://ant.design/components/tooltip-cn
const meta = {
  componentName: 'Tooltip',
  title: {
    type: 'i18n',
    'zh-CN': '文字提示',
    'en-US': 'Tooltip',
  },
  description: {
    type: 'i18n',
    'zh-CN': '简单的文字提示气泡框。',
    'en-US': 'Simple text popup box.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data Display',
  },
  docUrl: 'https://ant.design/components/tooltip-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '提示文字',
            'en-US': 'title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '提示文字',
            'en-US': 'The text shown in the tooltip',
          },
        },
        setter: [
          {
            componentName: 'FunctionSetter',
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
        name: 'color',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '背景颜色',
            'en-US': 'The background color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置背景颜色，使用该属性后内部文字颜色将自适应',
            'en-US':
              'The background color. After using this attribute, the internal text color will adapt automatically',
          },
        },
        setter: 'ColorSetter',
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
      isContainer: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '文字提示',
        'en-US': 'Tooltip',
      },
      screenshot: './screenshots/tooltip.webp',
      schema: {
        componentName: 'Tooltip',
        props: {
          title: '提示',
        },
        children: [
          {
            componentName: 'Button',
            props: {},
            children: '文字提示',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
