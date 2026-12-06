import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (collapse); see https://vant-ui.github.io/vant/#/zh-CN/collapse
const meta = {
  componentName: 'VanCollapse',
  title: {
    type: 'i18n',
    'zh-CN': '折叠面板',
    'en-US': 'Collapse',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '将一组内容放置在多个折叠面板中，点击面板的标题可以展开或收缩其内容。',
    'en-US':
      'Place a group of content in multiple collapsible panels, click the title of the panel to expand or contract its content.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '展示组件',
    'en-US': 'Display Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/collapse',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前展开面板的 name',
            'en-US': 'v-model',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前展开面板的 name',
            'en-US': 'Names of current active panels',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'accordion',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启手风琴模式',
            'en-US': 'accordion',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启手风琴模式',
            'en-US': 'Whether to be accordion mode',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'border',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示外边框',
            'en-US': 'border',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示外边框',
            'en-US': 'Whether to show outer border',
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
      events: [
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '切换面板时触发',
            'en-US': 'Emitted when switching panel',
          },
          template:
            "onChange(extParams) {\n  // Emitted when switching panel\n  console.log('onChange', extParams)\n}",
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
        'zh-CN': '折叠面板',
        'en-US': 'Collapse',
      },
      screenshot: './screenshots/collapse.webp',
      schema: {
        componentName: 'VanCollapse',
        props: {
          modelValue: [],
        },
        children: [
          {
            componentName: 'VanCollapseItem',
            props: {
              title: '面板一',
              name: '1',
            },
            children: '内容一',
          },
          {
            componentName: 'VanCollapseItem',
            props: {
              title: '面板二',
              name: '2',
            },
            children: '内容二',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
