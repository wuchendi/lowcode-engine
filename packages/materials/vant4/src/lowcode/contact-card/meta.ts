import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (contact-card); see https://vant-ui.github.io/vant/#/zh-CN/contact-card
const meta = {
  componentName: 'VanContactCard',
  title: {
    type: 'i18n',
    'zh-CN': '联系人卡片',
    'en-US': 'ContactCard',
  },
  description: {
    type: 'i18n',
    'zh-CN': '以卡片的形式展示联系人信息。',
    'en-US': 'Display contact information in the form of cards.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '业务组件',
    'en-US': 'Business Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/contact-card',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '卡片类型',
            'en-US': 'type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '卡片类型，可选值为 edit',
            'en-US': 'Can be set to edit',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'add',
      },
      {
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '联系人姓名',
            'en-US': 'Name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '联系人姓名',
            'en-US': 'Name',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'tel',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '联系人手机号',
            'en-US': 'Phone',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '联系人手机号',
            'en-US': 'Phone',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'addText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '添加时的文案提示',
            'en-US': 'Add card text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '添加时的文案提示',
            'en-US': 'Add card text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'editable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否可以编辑联系人',
            'en-US': 'editable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否可以编辑联系人',
            'en-US': 'Whether to allow editing of contacts',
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
          name: 'onClick',
          description: {
            type: 'i18n',
            'zh-CN': '点击时触发',
            'en-US': 'Emitted when component is clicked',
          },
          template:
            "onClick(extParams) {\n  // Emitted when component is clicked\n  console.log('onClick', extParams)\n}",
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
        'zh-CN': '联系人卡片',
        'en-US': 'ContactCard',
      },
      screenshot: './screenshots/contact-card.webp',
      schema: {
        componentName: 'VanContactCard',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
