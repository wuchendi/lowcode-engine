import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (collapse); see https://element-plus.org/zh-CN/component/collapse.html
const meta = {
  componentName: 'ElCollapse',
  title: {
    type: 'i18n',
    'zh-CN': '折叠面板',
    'en-US': 'Collapse',
  },
  description: {
    type: 'i18n',
    'zh-CN': '通过折叠面板收纳内容区域',
    'en-US': 'Use Collapse to store contents.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/collapse.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前活动面板',
            'en-US': 'Currently active panel',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '当前活动面板，在手风琴模式下其类型是string，在其他模式下是array',
            'en-US':
              'currently active panel, the type is string in accordion mode, otherwise it is array',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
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
            'zh-CN': '是否手风琴模式',
            'en-US': 'accordion',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否手风琴模式',
            'en-US': 'whether to activate accordion mode',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'expandIconPosition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'expandIconPosition',
            'en-US': 'Expand icon position',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'set expand icon position',
            'en-US': 'set expand icon position',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'left',
                value: 'left',
              },
              {
                title: 'right',
                value: 'right',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'right',
      },
      {
        name: 'beforeCollapse',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'beforeCollapse',
            'en-US': 'beforeCollapse',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'before-collapse hook before the collapse state changes. If false is returned or a Promise is returned and then is rejected, will stop collapsing',
            'en-US':
              'before-collapse hook before the collapse state changes. If false is returned or a Promise is returned and then is rejected, will stop collapsing',
          },
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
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
            'zh-CN':
              '切换当前活动面板，在手风琴模式下其类型是string，在其他模式下是array',
            'en-US':
              'triggers when active panels change, the parameter type is string in accordion mode, otherwise it is array',
          },
          template:
            "onChange(...args, extParams) {\n  // triggers when active panels change, the parameter type is string in accordion mode, otherwise it is array\n  console.log('onChange', ...args)\n}",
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
        componentName: 'ElCollapse',
        props: {},
        children: [
          {
            componentName: 'ElCollapseItem',
            props: {
              title: '面板一',
              name: '1',
            },
            children: '内容一',
          },
          {
            componentName: 'ElCollapseItem',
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
