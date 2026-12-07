import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (contact-edit); see https://vant-ui.github.io/vant/#/zh-CN/contact-edit
const meta = {
  componentName: 'VanContactEdit',
  title: {
    type: 'i18n',
    'zh-CN': '联系人编辑',
    'en-US': 'ContactEdit',
  },
  description: {
    type: 'i18n',
    'zh-CN': '编辑并保存联系人信息。',
    'en-US': 'Edit and save the contact information.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/contact-edit',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'contactInfo',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '联系人信息',
            'en-US': 'Contact Info',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '联系人信息',
            'en-US': 'Contact Info',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'isEdit',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为编辑联系人',
            'en-US': 'Whether is editing',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为编辑联系人',
            'en-US': 'Whether is editing',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'isSaving',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示保存按钮加载动画',
            'en-US': 'isSaving',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示保存按钮加载动画',
            'en-US': 'Whether to show save button loading status',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'isDeleting',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示删除按钮加载动画',
            'en-US': 'isDeleting',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示删除按钮加载动画',
            'en-US': 'Whether to show delete button loading status',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'telValidator',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '手机号格式校验函数',
            'en-US': 'telValidator',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '手机号格式校验函数',
            'en-US': 'The method to validate tel',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'showSetDefault',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示默认联系人栏',
            'en-US': 'showSetDefault',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示默认联系人栏',
            'en-US': 'Whether to show default contact switch',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'setDefaultLabel',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认联系人栏文案',
            'en-US': 'Default contact switch label',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认联系人栏文案',
            'en-US': 'default contact switch label',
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
          name: 'onSave',
          description: {
            type: 'i18n',
            'zh-CN': '点击保存按钮时触发',
            'en-US': 'Emitted when the save button is clicked',
          },
          template:
            "onSave(extParams) {\n  // Emitted when the save button is clicked\n  console.log('onSave', extParams)\n}",
        },
        {
          name: 'onDelete',
          description: {
            type: 'i18n',
            'zh-CN': '点击删除按钮时触发',
            'en-US': 'Emitted when the delete button is clicked',
          },
          template:
            "onDelete(extParams) {\n  // Emitted when the delete button is clicked\n  console.log('onDelete', extParams)\n}",
        },
        {
          name: 'onChangeDefault',
          description: {
            type: 'i18n',
            'zh-CN': '切换是否为默认联系人时触发',
            'en-US': 'Emitted when the default contact is switched',
          },
          template:
            "onChangeDefault(extParams) {\n  // Emitted when the default contact is switched\n  console.log('onChangeDefault', extParams)\n}",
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
        'zh-CN': '联系人编辑',
        'en-US': 'ContactEdit',
      },
      screenshot: './screenshots/contact-edit.webp',
      schema: {
        componentName: 'VanContactEdit',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
