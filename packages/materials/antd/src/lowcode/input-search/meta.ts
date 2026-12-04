import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (input); see https://ant.design/components/input-cn
const meta = {
  componentName: 'Input.Search',
  title: '输入框 Search',
  group: 'Ant Design 组件',
  category: '数据录入',
  docUrl: 'https://ant.design/components/input-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'enterButton',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否有确认按钮',
            'en-US': 'enterButton',
          },
          tip: '是否有确认按钮，可设为按钮文字。该属性会与 addonAfter 冲突。',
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
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '搜索 loading',
            'en-US': 'loading',
          },
          tip: '搜索 loading',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'searchIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义搜索图标',
            'en-US': 'searchIcon',
          },
          tip: '自定义搜索图标',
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
        name: 'variant',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '形态变体',
            'en-US': 'variant',
          },
          tip: '形态变体',
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'outlined',
                value: 'outlined',
              },
              {
                title: 'borderless',
                value: 'borderless',
              },
              {
                title: 'filled',
                value: 'filled',
              },
              {
                title: 'underlined',
                value: 'underlined',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'outlined',
      },
      {
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'placeholder',
            'en-US': 'placeholder',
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
          name: 'onSearch',
          description: '点击搜索图标、清除图标，或按下回车键时的回调',
          template:
            "onSearch(...args) {\n  // 点击搜索图标、清除图标，或按下回车键时的回调\n  console.log('onSearch', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '输入框 Search',
      screenshot: './screenshots/input-search.webp',
      schema: {
        componentName: 'Input.Search',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
