import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (space); see https://ant.design/components/space-cn
const meta = {
  componentName: 'Space',
  title: {
    type: 'i18n',
    'zh-CN': '间距',
    'en-US': 'Space',
  },
  description: {
    type: 'i18n',
    'zh-CN': '设置组件之间的间距。',
    'en-US': 'Set components spacing.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '布局',
    'en-US': 'Layout',
  },
  docUrl: 'https://ant.design/components/space-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'align',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '对齐方式',
            'en-US': 'Align items',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '对齐方式',
            'en-US': 'Align items',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'start',
                value: 'start',
              },
              {
                title: 'end',
                value: 'end',
              },
              {
                title: 'center',
                value: 'center',
              },
              {
                title: 'baseline',
                value: 'baseline',
              },
              {
                title: 'stretch',
                value: 'stretch',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'orientation',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '间距方向',
            'en-US': 'The space direction',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '间距方向',
            'en-US': 'The space direction',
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
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '间距大小',
            'en-US': 'The space size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '间距大小',
            'en-US': 'The space size',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'small',
      },
      {
        name: 'separator',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '分隔符',
            'en-US': 'Separator',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置分隔符',
            'en-US': 'Set separator',
          },
        },
        setter: [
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
        name: 'vertical',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否垂直',
            'en-US': 'Orientation',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否垂直，和 orientation 同时配置以 orientation 优先',
            'en-US':
              'Orientation, Simultaneously configure with orientation and prioritize orientation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'wrap',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否自动换行',
            'en-US': 'Auto wrap line',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否自动换行，仅在 horizontal 时有效',
            'en-US': 'Auto wrap line, when horizontal effective',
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
      isContainer: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '间距',
        'en-US': 'Space',
      },
      screenshot: './screenshots/space.webp',
      schema: {
        componentName: 'Space',
        props: {},
        children: [
          {
            componentName: 'Button',
            props: {},
            children: '按钮一',
          },
          {
            componentName: 'Button',
            props: {},
            children: '按钮二',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
