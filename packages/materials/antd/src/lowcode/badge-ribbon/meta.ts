import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (badge); see https://ant.design/components/badge-cn
const meta = {
  componentName: 'Badge.Ribbon',
  title: '徽标数 Ribbon',
  group: 'Ant Design 组件',
  category: '数据展示',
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
            'en-US': 'color',
          },
          tip: '自定义缎带的颜色',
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
          tip: '缎带的位置，start 和 end 随文字方向（RTL 或 LTR）变动',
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
            'en-US': 'text',
          },
          tip: '缎带中填入的内容',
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
      title: '徽标数 Ribbon',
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
