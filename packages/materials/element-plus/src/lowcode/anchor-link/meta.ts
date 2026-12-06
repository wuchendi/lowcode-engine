import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (anchor); see https://element-plus.org/zh-CN/component/anchor.html
const meta = {
  componentName: 'ElAnchorLink',
  title: {
    type: 'i18n',
    'zh-CN': '锚点 AnchorLink',
    'en-US': 'Anchor AnchorLink',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '导航组件',
    'en-US': 'Navigation',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/anchor.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '链接的文本内容',
            'en-US': 'title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '链接的文本内容',
            'en-US': 'The text content of the anchor link.',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'href',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '链接的地址',
            'en-US': 'href',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '链接的地址。',
            'en-US': 'The address of the anchor link.',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'sub-link',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '子链接的槽位',
            'en-US': 'Slots for child links',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '子链接的槽位',
            'en-US': 'Slots for child links.',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onClick',
          description: {
            type: 'i18n',
            'zh-CN': '点击时触发',
            'en-US': 'Triggered on click',
          },
          template:
            "onClick(event, extParams) {\n  console.log('onClick', event)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
      nestingRule: {
        parentWhitelist: ['ElAnchor'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '锚点 AnchorLink',
        'en-US': 'Anchor AnchorLink',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'ElAnchorLink',
        props: {},
        children: '锚点',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
