import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (badge); see https://ant.design/components/badge-cn
const meta = {
  componentName: 'Badge.Ribbon',
  title: {
    type: 'i18n',
    'zh-CN': '徽标数 Ribbon',
    'en-US': 'Badge Ribbon',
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
  docUrl: 'https://ant.design/components/badge-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'color',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义缎带的颜色',
            'en-US': 'Customize Ribbon color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义缎带的颜色',
            'en-US': 'Customize Ribbon color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
      },
      {
        name: 'placement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '缎带的位置',
            'en-US': 'placement',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '缎带的位置，start 和 end 随文字方向（RTL 或 LTR）变动',
            'en-US':
              'The placement of the Ribbon, start and end follow text direction (RTL or LTR)',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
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
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'end',
      },
      {
        name: 'text',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '缎带中填入的内容',
            'en-US': 'Content inside the Ribbon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '缎带中填入的内容',
            'en-US': 'Content inside the Ribbon',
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
        'zh-CN': '徽标数 Ribbon',
        'en-US': 'Badge Ribbon',
      },
      screenshot: './screenshots/badge-ribbon.webp',
      schema: {
        componentName: 'Badge.Ribbon',
        props: {
          text: '标签',
        },
        children: [
          {
            componentName: 'Card',
            props: {
              title: '卡片',
            },
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
