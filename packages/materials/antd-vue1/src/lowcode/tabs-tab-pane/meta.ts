import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (tabs); see https://1x.antdv.com/components/tabs-cn/
const meta = {
  componentName: 'ATabsTabPane',
  title: {
    type: 'i18n',
    'zh-CN': '标签页 TabPane',
    'en-US': 'Tabs TabPane',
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
  docUrl: 'https://1x.antdv.com/components/tabs-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'forceRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'forceRender',
            'en-US': 'forceRender',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '被隐藏时是否渲染 DOM 结构',
            'en-US':
              'Forced render of content in tabs, not lazy render after clicking on tabs',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'tab',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选项卡头显示文字',
            'en-US': 'tab',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选项卡头显示文字',
            'en-US': "Show text in TabPane's head",
          },
        },
        setter: 'StringSetter',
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
      nestingRule: {
        parentWhitelist: ['ATabs'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '标签页 TabPane',
        'en-US': 'Tabs TabPane',
      },
      screenshot: './screenshots/tabs-tab-pane.webp',
      schema: {
        componentName: 'ATabsTabPane',
        props: {
          tab: '标签',
        },
        children: '内容',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
