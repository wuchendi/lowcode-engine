import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (collapse); see https://element.eleme.cn/#/zh-CN/component/collapse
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
    'zh-CN': '其他',
    'en-US': 'Others',
  },
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/collapse',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前激活的面板',
            'en-US': 'Currently active panel',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '当前激活的面板(如果是手风琴模式，绑定值类型需要为string，否则为array)',
            'en-US': 'currently active panel',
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
              '当前激活面板改变时触发(如果是手风琴模式，参数 activeNames 类型为string，否则为array)',
            'en-US': 'triggers when active panels change',
          },
          template:
            "onChange(extParams) {\n  // triggers when active panels change\n  console.log('onChange', extParams)\n}",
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
