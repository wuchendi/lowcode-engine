import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (address-edit); see https://vant-ui.github.io/vant/v2/#/zh-CN/address-edit
const meta = {
  componentName: 'VanAddressEdit',
  title: {
    type: 'i18n',
    'zh-CN': '地址编辑',
    'en-US': 'AddressEdit',
  },
  description: {
    type: 'i18n',
    'zh-CN': '收货地址编辑组件，用于新建、更新、删除收货地址。',
    'en-US': 'AddressEdit',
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
  docUrl: 'https://vant-ui.github.io/vant/v2/#/zh-CN/address-edit',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'areaList',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '地区列表',
            'en-US': 'Area List',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '地区列表',
            'en-US': 'Area List',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'areaColumnsPlaceholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '地区选择列占位提示文字',
            'en-US': 'Placeholder of area columns',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '地区选择列占位提示文字',
            'en-US': 'placeholder of area columns',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'StringSetter',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'areaPlaceholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '地区输入框占位提示文字',
            'en-US': 'areaPlaceholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '地区输入框占位提示文字',
            'en-US': 'placeholder of area input field',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'addressInfo',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '收货人信息初始值',
            'en-US': 'Address Info',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '收货人信息初始值',
            'en-US': 'Address Info',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'searchResult',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '详细地址搜索结果',
            'en-US': 'Address search result',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '详细地址搜索结果',
            'en-US': 'Address search result',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: {
                componentName: 'ObjectSetter',
                initialValue: {
                  name: '地点',
                  address: '浙江省杭州市',
                },
                props: {
                  config: {
                    items: [
                      {
                        name: 'name',
                        title: {
                          type: 'i18n',
                          'zh-CN': '名称',
                          'en-US': 'Name',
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
        name: 'showPostal',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示邮政编码',
            'en-US': 'showPostal',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示邮政编码',
            'en-US': 'Whether to show postal field',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'showDelete',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示删除按钮',
            'en-US': 'showDelete',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示删除按钮',
            'en-US': 'Whether to show delete button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'showSetDefault',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示默认地址栏',
            'en-US': 'showSetDefault',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示默认地址栏',
            'en-US': 'Whether to show default address switch',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'showSearchResult',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示搜索结果',
            'en-US': 'showSearchResult',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示搜索结果',
            'en-US': 'Whether to show address search result',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'showArea',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示地区',
            'en-US': 'showArea',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示地区',
            'en-US': 'Whether to show area cell',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'showDetail',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示详细地址',
            'en-US': 'showDetail',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示详细地址',
            'en-US': 'Whether to show detail field',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'disableArea',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用地区选择',
            'en-US': 'disableArea',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用地区选择',
            'en-US': 'Whether to disable area select',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'saveButtonText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '保存按钮文字',
            'en-US': 'Save button text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '保存按钮文字',
            'en-US': 'Save button text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'deleteButtonText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '删除按钮文字',
            'en-US': 'Delete button text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '删除按钮文字',
            'en-US': 'Delete button text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'detailRows',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '详细地址输入框行数',
            'en-US': 'Detail input rows',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '详细地址输入框行数',
            'en-US': 'Detail input rows',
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
        defaultValue: '1',
      },
      {
        name: 'detailMaxlength',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '详细地址最大长度',
            'en-US': 'Detail maxlength',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '详细地址最大长度',
            'en-US': 'Detail maxlength',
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
        defaultValue: '200',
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
        name: 'telMaxlength',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '手机号最大长度',
            'en-US': 'Tel maxlength',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '手机号最大长度',
            'en-US': 'Tel maxlength',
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
        name: 'postalValidator',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '邮政编码格式校验函数',
            'en-US': 'postalValidator',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '邮政编码格式校验函数',
            'en-US': 'The method to validate postal',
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
        name: 'validator',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义校验函数',
            'en-US': 'Custom validator',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义校验函数',
            'en-US': 'Custom validator',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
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
          name: 'onFocus',
          description: {
            type: 'i18n',
            'zh-CN': '输入框聚焦时触发',
            'en-US': 'Emitted when field is focused',
          },
          template:
            "onFocus(extParams) {\n  // Emitted when field is focused\n  console.log('onFocus', extParams)\n}",
        },
        {
          name: 'onDelete',
          description: {
            type: 'i18n',
            'zh-CN': '确认删除地址时触发',
            'en-US': 'Emitted when confirming delete',
          },
          template:
            "onDelete(extParams) {\n  // Emitted when confirming delete\n  console.log('onDelete', extParams)\n}",
        },
        {
          name: 'onCancel-delete',
          description: {
            type: 'i18n',
            'zh-CN': '取消删除地址时触发',
            'en-US': 'Emitted when canceling delete',
          },
          template:
            "onCancelDelete(extParams) {\n  // Emitted when canceling delete\n  console.log('onCancelDelete', extParams)\n}",
        },
        {
          name: 'onSelect-search',
          description: {
            type: 'i18n',
            'zh-CN': '选中搜索结果时触发',
            'en-US': 'Emitted when a search result is selected',
          },
          template:
            "onSelectSearch(extParams) {\n  // Emitted when a search result is selected\n  console.log('onSelectSearch', extParams)\n}",
        },
        {
          name: 'onClick-area',
          description: {
            type: 'i18n',
            'zh-CN': '点击收件地区时触发',
            'en-US': 'Emitted when the area field is clicked',
          },
          template:
            "onClickArea(extParams) {\n  // Emitted when the area field is clicked\n  console.log('onClickArea', extParams)\n}",
        },
        {
          name: 'onChange-area',
          description: {
            type: 'i18n',
            'zh-CN': '修改收件地区时触发',
            'en-US': 'Emitted when area changed',
          },
          template:
            "onChangeArea(extParams) {\n  // Emitted when area changed\n  console.log('onChangeArea', extParams)\n}",
        },
        {
          name: 'onChange-detail',
          description: {
            type: 'i18n',
            'zh-CN': '修改详细地址时触发',
            'en-US': 'Emitted when address detail changed',
          },
          template:
            "onChangeDetail(extParams) {\n  // Emitted when address detail changed\n  console.log('onChangeDetail', extParams)\n}",
        },
        {
          name: 'onChange-default',
          description: {
            type: 'i18n',
            'zh-CN': '切换是否使用默认地址时触发',
            'en-US': 'Emitted when switching default address',
          },
          template:
            "onChangeDefault(extParams) {\n  // Emitted when switching default address\n  console.log('onChangeDefault', extParams)\n}",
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
        'zh-CN': '地址编辑',
        'en-US': 'AddressEdit',
      },
      screenshot: './screenshots/address-edit.webp',
      schema: {
        componentName: 'VanAddressEdit',
        props: {},
        children: '地址编辑',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
