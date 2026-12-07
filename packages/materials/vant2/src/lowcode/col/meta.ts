import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (col); see https://vant-ui.github.io/vant/v2/#/zh-CN/col
const meta = {
  componentName: 'VanCol',
  title: {
    type: 'i18n',
    'zh-CN': '布局',
    'en-US': 'Layout',
  },
  description: {
    type: 'i18n',
    'zh-CN': 'Layout 提供了 van-row 和 van-col 两个组件来进行行列布局。',
    'en-US': 'Quickly and easily create layouts with van-row and van-col.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '基础组件',
    'en-US': 'Basic Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/v2/#/zh-CN/col',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'span',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列元素宽度',
            'en-US': 'span',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列元素宽度',
            'en-US': 'number of column the grid spans',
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
        name: 'offset',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列元素偏移距离',
            'en-US': 'offset',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列元素偏移距离',
            'en-US': 'number of spacing on the left side of the grid',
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
        name: 'tag',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义元素标签',
            'en-US': 'Custom element tag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义元素标签',
            'en-US': 'Custom element tag',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'div',
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onClick',
          description: {
            type: 'i18n',
            'zh-CN': '点击时触发',
            'en-US': 'Emitted when the row is clicked',
          },
          template:
            "onClick(extParams) {\n  // Emitted when the row is clicked\n  console.log('onClick', extParams)\n}",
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
        'zh-CN': '布局',
        'en-US': 'Layout',
      },
      screenshot: './screenshots/col.webp',
      schema: {
        componentName: 'VanCol',
        props: {
          span: 12,
        },
        children: [
          {
            componentName: 'div',
            props: {},
            children: 'col',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
