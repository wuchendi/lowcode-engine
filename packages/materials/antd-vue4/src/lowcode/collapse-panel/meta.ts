import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (collapse); see https://antdv.com/components/collapse-cn
const meta = {
  componentName: 'ACollapsePanel',
  title: {
    type: 'i18n',
    'zh-CN': '折叠面板 CollapsePanel',
    'en-US': 'Collapse CollapsePanel',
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
  docUrl: 'https://antdv.com/components/collapse-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'collapsible',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'collapsible',
            'en-US': 'collapsible',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否可折叠或指定可折叠触发区域',
            'en-US':
              'Specify whether the panel be collapsible or the trigger area of collapsible',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'header',
                value: 'header',
              },
              {
                title: 'disabled',
                value: 'disabled',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'extra',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'extra',
            'en-US': 'extra',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义渲染每个面板右上角的内容',
            'en-US': 'extra element in the corner',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
        supportVariable: true,
      },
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
              'Forced render of content on panel, instead of lazy rending after clicking on header',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'header',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '面板头内容',
            'en-US': 'Title of the panel',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '面板头内容',
            'en-US': 'Title of the panel',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'showArrow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示当前面板上的箭头',
            'en-US': 'If false',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示当前面板上的箭头',
            'en-US': 'If false, panel will not show arrow icon',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
        parentWhitelist: ['ACollapse'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '折叠面板 CollapsePanel',
        'en-US': 'Collapse CollapsePanel',
      },
      screenshot: './screenshots/collapse-panel.webp',
      schema: {
        componentName: 'ACollapsePanel',
        props: {
          header: '面板',
        },
        children: '内容',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
