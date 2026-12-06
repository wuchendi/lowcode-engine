import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (input); see https://ant.design/components/input-cn
const meta = {
  componentName: 'Input.Search',
  title: {
    type: 'i18n',
    'zh-CN': '输入框 Search',
    'en-US': 'Input Search',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据录入',
    'en-US': 'Data Entry',
  },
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
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否有确认按钮，可设为按钮文字。该属性会与 addonAfter 冲突。',
            'en-US':
              'false displays the default button color, true uses the primary color, or you can provide a custom button. Conflicts with addonAfter.',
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
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '搜索 loading',
            'en-US': 'Search box with loading',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '搜索 loading',
            'en-US': 'Search box with loading',
          },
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
            'en-US': 'Customize the search icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义搜索图标',
            'en-US': 'Customize the search icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd',
              component: 'Icon',
              nameProp: 'type',
            },
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
          {
            componentName: 'StringSetter',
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
            'en-US': 'Variants of Input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '形态变体',
            'en-US': 'Variants of Input',
          },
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
          description: {
            type: 'i18n',
            'zh-CN': '点击搜索图标、清除图标，或按下回车键时的回调',
            'en-US':
              'The callback function triggered when you click on the search-icon, the clear-icon or press the Enter key',
          },
          template:
            "onSearch(...args) {\n  // The callback function triggered when you click on the search-icon, the clear-icon or press the Enter key\n  console.log('onSearch', ...args)\n}",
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
        'zh-CN': '输入框 Search',
        'en-US': 'Input Search',
      },
      screenshot: './screenshots/input-search.webp',
      schema: {
        componentName: 'Input.Search',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
