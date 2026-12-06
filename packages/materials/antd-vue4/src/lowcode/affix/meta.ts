import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (affix); see https://antdv.com/components/affix-cn
const meta = {
  componentName: 'AAffix',
  title: {
    type: 'i18n',
    'zh-CN': '固钉',
    'en-US': 'Affix',
  },
  description: {
    type: 'i18n',
    'zh-CN': '将页面元素钉在可视范围。',
    'en-US':
      'Wrap Affix around another component to make it stick the viewport.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '其他',
    'en-US': 'Other',
  },
  docUrl: 'https://antdv.com/components/affix-cn',
  devMode: 'proCode',
  configure: {
    props: [],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '固定状态改变时触发的回调函数',
            'en-US': 'Callback for when Affix state is changed',
          },
          template:
            "onChange(extParams) {\n  // Callback for when Affix state is changed\n  console.log('onChange', extParams)\n}",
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
        'zh-CN': '固钉',
        'en-US': 'Affix',
      },
      screenshot: './screenshots/affix.webp',
      schema: {
        componentName: 'AAffix',
        children: [
          {
            componentName: 'AButton',
            props: {},
            children: '固钉',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
