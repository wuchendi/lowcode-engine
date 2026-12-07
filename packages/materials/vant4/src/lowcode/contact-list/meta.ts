import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (contact-list); see https://vant-ui.github.io/vant/#/zh-CN/contact-list
const meta = {
  componentName: 'VanContactList',
  title: {
    type: 'i18n',
    'zh-CN': '联系人列表',
    'en-US': 'ContactList',
  },
  description: {
    type: 'i18n',
    'zh-CN': '展示联系人列表。',
    'en-US': 'Used to display the contact list.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/contact-list',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前选中联系人的 id',
            'en-US': 'Id of chosen contact',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前选中联系人的 id',
            'en-US': 'Id of chosen contact',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'list',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '联系人列表',
            'en-US': 'Contact list',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '联系人列表',
            'en-US': 'Contact list',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: {
                componentName: 'ObjectSetter',
                initialValue: {
                  type: 'JSFunction',
                  value:
                    '() => ({"id":Math.random().toString(36).slice(2, 8),"name":"张三","tel":"13000000000"})',
                },
                props: {
                  config: {
                    items: [
                      {
                        name: 'name',
                        title: {
                          type: 'i18n',
                          'zh-CN': '姓名',
                          'en-US': 'Name',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                      {
                        name: 'tel',
                        title: {
                          type: 'i18n',
                          'zh-CN': '电话',
                          'en-US': 'Phone',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                      {
                        name: 'id',
                        title: {
                          type: 'i18n',
                          'zh-CN': '唯一标识',
                          'en-US': 'ID',
                        },
                        setter: [
                          {
                            componentName: 'StringSetter',
                          },
                          {
                            componentName: 'NumberSetter',
                          },
                        ],
                      },
                      {
                        name: 'isDefault',
                        title: {
                          type: 'i18n',
                          'zh-CN': '是否默认',
                          'en-US': 'Default',
                        },
                        setter: 'BoolSetter',
                      },
                    ],
                  },
                },
              },
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'addText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '新建按钮文案',
            'en-US': 'Add button text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '新建按钮文案',
            'en-US': 'Add button text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'defaultTagText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认联系人标签文案',
            'en-US': 'Default tag text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认联系人标签文案',
            'en-US': 'Default tag text',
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
          name: 'onAdd',
          description: {
            type: 'i18n',
            'zh-CN': '点击新增按钮时触发',
            'en-US': 'Emitted when the add button is clicked',
          },
          template:
            "onAdd(extParams) {\n  // Emitted when the add button is clicked\n  console.log('onAdd', extParams)\n}",
        },
        {
          name: 'onEdit',
          description: {
            type: 'i18n',
            'zh-CN': '点击编辑按钮时触发',
            'en-US': 'Emitted when the edit button is clicked',
          },
          template:
            "onEdit(extParams) {\n  // Emitted when the edit button is clicked\n  console.log('onEdit', extParams)\n}",
        },
        {
          name: 'onSelect',
          description: {
            type: 'i18n',
            'zh-CN': '切换选中的联系人时触发',
            'en-US': 'Emitted when a contact is selected',
          },
          template:
            "onSelect(extParams) {\n  // Emitted when a contact is selected\n  console.log('onSelect', extParams)\n}",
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
        'zh-CN': '联系人列表',
        'en-US': 'ContactList',
      },
      screenshot: './screenshots/contact-list.webp',
      schema: {
        componentName: 'VanContactList',
        props: {
          modelValue: '1',
          list: [
            {
              id: '1',
              name: '张三',
              tel: '13000000000',
              isDefault: true,
            },
          ],
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
