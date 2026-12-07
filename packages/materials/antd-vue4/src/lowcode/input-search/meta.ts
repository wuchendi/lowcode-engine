import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (input); see https://antdv.com/components/input-cn
const meta = {
  componentName: 'AInputSearch',
  title: {
    type: 'i18n',
    'zh-CN': '输入框 InputSearch',
    'en-US': 'Input InputSearch',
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
  docUrl: 'https://antdv.com/components/input-cn',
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
            'zh-CN': '是否有确认按钮，可设为按钮文字。该属性会与 addon 冲突。',
            'en-US':
              'to show an enter button after input. This prop is conflict with addon.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '搜索 loading',
            'en-US': 'loading',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '搜索 loading',
            'en-US': 'loading',
          },
        },
        setter: 'BoolSetter',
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
            'zh-CN': '点击搜索或按下回车键时的回调',
            'en-US':
              'The callback function that is triggered when you click on the search-icon or press Enter key.',
          },
          template:
            "onSearch(extParams) {\n  // The callback function that is triggered when you click on the search-icon or press Enter key.\n  console.log('onSearch', extParams)\n}",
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
        'zh-CN': '输入框 InputSearch',
        'en-US': 'Input InputSearch',
      },
      screenshot: './screenshots/input-search.webp',
      schema: {
        componentName: 'AInputSearch',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
