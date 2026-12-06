import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (address-list); see https://vant-ui.github.io/vant/#/zh-CN/address-list
const meta = {
  componentName: 'VanAddressList',
  title: {
    type: 'i18n',
    'zh-CN': '地址列表',
    'en-US': 'AddressList',
  },
  description: {
    type: 'i18n',
    'zh-CN': '展示地址信息列表。',
    'en-US': 'Display a list of receiving addresses.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/address-list',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前选中地址的 id',
            'en-US': 'Id of chosen address',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前选中地址的 id，支持多选（类型为 []）',
            'en-US':
              'Id of chosen address, support multiple selection (type is [])',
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
        name: 'list',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '地址列表',
            'en-US': 'Address list',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '地址列表',
            'en-US': 'Address list',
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
                    '() => ({"id":Math.random().toString(36).slice(2, 8),"name":"张三","tel":"13000000000","address":"浙江省杭州市"})',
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
                        name: 'address',
                        title: {
                          type: 'i18n',
                          'zh-CN': '地址',
                          'en-US': 'Address',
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
        name: 'disabledList',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '不可配送地址列表',
            'en-US': 'Disabled address list',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '不可配送地址列表',
            'en-US': 'Disabled address list',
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
                    '() => ({"id":Math.random().toString(36).slice(2, 8),"name":"张三","tel":"13000000000","address":"浙江省杭州市"})',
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
                        name: 'address',
                        title: {
                          type: 'i18n',
                          'zh-CN': '地址',
                          'en-US': 'Address',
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
        name: 'disabledText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '不可配送提示文案',
            'en-US': 'Disabled text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '不可配送提示文案',
            'en-US': 'Disabled text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'switchable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否允许切换地址',
            'en-US': 'switchable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否允许切换地址',
            'en-US': 'Whether to allow switch address',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'showAddButton',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示底部按钮',
            'en-US': 'showAddButton',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示底部按钮',
            'en-US': 'Whether to show add button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'addButtonText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '底部按钮文字',
            'en-US': 'Add button text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '底部按钮文字',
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
            'zh-CN': '默认地址标签文字',
            'en-US': 'Default tag text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认地址标签文字',
            'en-US': 'Default tag text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'rightIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '右侧图标名称或图片链接',
            'en-US': 'Right Icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '右侧图标名称或图片链接，等同于 Icon 组件的 name 属性',
            'en-US': 'Right Icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'vant',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 'edit',
      },
      {
        name: 'top',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '在顶部插入内容',
            'en-US': 'Custom content before list',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '在顶部插入内容',
            'en-US': 'Custom content before list',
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
      {
        name: 'item-bottom',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '在列表项底部插入内容',
            'en-US': 'item-bottom',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '在列表项底部插入内容',
            'en-US': 'Custom content after list item',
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
      {
        name: 'tag',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义列表项标签内容',
            'en-US': 'tag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义列表项标签内容',
            'en-US': 'Custom tag of list item',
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
            'en-US': 'Emitted when the edit icon of address is clicked',
          },
          template:
            "onEdit(extParams) {\n  // Emitted when the edit icon of address is clicked\n  console.log('onEdit', extParams)\n}",
        },
        {
          name: 'onSelect',
          description: {
            type: 'i18n',
            'zh-CN': '切换选中的地址时触发',
            'en-US': 'Emitted when an address is selected',
          },
          template:
            "onSelect(extParams) {\n  // Emitted when an address is selected\n  console.log('onSelect', extParams)\n}",
        },
        {
          name: 'onEditDisabled',
          description: {
            type: 'i18n',
            'zh-CN': '编辑不可配送的地址时触发',
            'en-US':
              'Emitted when the edit icon of disabled address is clicked',
          },
          template:
            "onEditDisabled(extParams) {\n  // Emitted when the edit icon of disabled address is clicked\n  console.log('onEditDisabled', extParams)\n}",
        },
        {
          name: 'onSelectDisabled',
          description: {
            type: 'i18n',
            'zh-CN': '选中不可配送的地址时触发',
            'en-US': 'Emitted when a disabled address is selected',
          },
          template:
            "onSelectDisabled(extParams) {\n  // Emitted when a disabled address is selected\n  console.log('onSelectDisabled', extParams)\n}",
        },
        {
          name: 'onClickItem',
          description: {
            type: 'i18n',
            'zh-CN': '点击任意地址时触发',
            'en-US': 'Emitted when an address item is clicked',
          },
          template:
            "onClickItem(extParams) {\n  // Emitted when an address item is clicked\n  console.log('onClickItem', extParams)\n}",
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
        'zh-CN': '地址列表',
        'en-US': 'AddressList',
      },
      screenshot: './screenshots/address-list.webp',
      schema: {
        componentName: 'VanAddressList',
        props: {},
        children: '地址列表',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
