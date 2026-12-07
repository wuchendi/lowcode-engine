import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (button); see https://antdv.com/components/button-cn
const meta = {
  componentName: 'AButtonGroup',
  title: {
    type: 'i18n',
    'zh-CN': '按钮 ButtonGroup',
    'en-US': 'Button ButtonGroup',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '通用',
    'en-US': 'General',
  },
  docUrl: 'https://antdv.com/components/button-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '按钮大小',
            'en-US': 'Size of the buttons',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '按钮大小',
            'en-US': 'Size of the buttons',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'large',
                value: 'large',
              },
              {
                title: 'middle',
                value: 'middle',
              },
              {
                title: 'small',
                value: 'small',
              },
            ],
          },
        },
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
        'zh-CN': '按钮 ButtonGroup',
        'en-US': 'Button ButtonGroup',
      },
      screenshot: './screenshots/button-group.webp',
      schema: {
        componentName: 'AButtonGroup',
        children: [
          {
            componentName: 'AButton',
            props: {},
            children: '按钮一',
          },
          {
            componentName: 'AButton',
            props: {},
            children: '按钮二',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
