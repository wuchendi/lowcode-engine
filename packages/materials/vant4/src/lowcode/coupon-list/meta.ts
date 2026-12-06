import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (coupon-list); see https://vant-ui.github.io/vant/#/zh-CN/coupon-list
const meta = {
  componentName: 'VanCouponList',
  title: {
    type: 'i18n',
    'zh-CN': '优惠券',
    'en-US': 'Coupon',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于优惠券的兑换和选择。',
    'en-US': 'Used for redemption and selection of coupons.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/coupon-list',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model:code',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前输入的兑换码',
            'en-US': 'v-model:code',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前输入的兑换码',
            'en-US': 'v-model:code',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'chosenCoupon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前选中优惠券的索引',
            'en-US': 'Index of chosen coupons',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前选中优惠券的索引,支持多选（类型为 []）',
            'en-US':
              'Index of chosen coupons, support multiple selection (type is [])',
          },
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
        defaultValue: -1,
      },
      {
        name: 'coupons',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '可用优惠券列表',
            'en-US': 'Coupon list',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可用优惠券列表',
            'en-US': 'Coupon list',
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
                    '() => ({"id":Math.random().toString(36).slice(2, 8),"name":"优惠券","condition":"无门槛","value":150,"valueDesc":"1.5","unitDesc":"元","startAt":1489104000,"endAt":1914592000})',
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
                        name: 'condition',
                        title: {
                          type: 'i18n',
                          'zh-CN': '满减条件',
                          'en-US': 'Condition',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                      {
                        name: 'value',
                        title: {
                          type: 'i18n',
                          'zh-CN': '优惠金额（分）',
                          'en-US': 'Value (cents)',
                        },
                        setter: 'NumberSetter',
                        isRequired: true,
                      },
                      {
                        name: 'valueDesc',
                        title: {
                          type: 'i18n',
                          'zh-CN': '优惠文案',
                          'en-US': 'Value text',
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
                        name: 'unitDesc',
                        title: {
                          type: 'i18n',
                          'zh-CN': '单位文案',
                          'en-US': 'Unit',
                        },
                        setter: 'StringSetter',
                      },
                      {
                        name: 'startAt',
                        title: {
                          type: 'i18n',
                          'zh-CN': '开始时间戳（秒）',
                          'en-US': 'Start (seconds)',
                        },
                        setter: 'NumberSetter',
                      },
                      {
                        name: 'endAt',
                        title: {
                          type: 'i18n',
                          'zh-CN': '结束时间戳（秒）',
                          'en-US': 'End (seconds)',
                        },
                        setter: 'NumberSetter',
                      },
                      {
                        name: 'description',
                        title: {
                          type: 'i18n',
                          'zh-CN': '描述',
                          'en-US': 'Description',
                        },
                        setter: 'StringSetter',
                      },
                      {
                        name: 'reason',
                        title: {
                          type: 'i18n',
                          'zh-CN': '不可用原因',
                          'en-US': 'Reason',
                        },
                        setter: 'StringSetter',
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
        name: 'disabledCoupons',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '不可用优惠券列表',
            'en-US': 'Disabled coupon list',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '不可用优惠券列表',
            'en-US': 'Disabled coupon list',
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
                    '() => ({"id":Math.random().toString(36).slice(2, 8),"name":"优惠券","condition":"无门槛","value":150,"valueDesc":"1.5","unitDesc":"元","startAt":1489104000,"endAt":1914592000})',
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
                        name: 'condition',
                        title: {
                          type: 'i18n',
                          'zh-CN': '满减条件',
                          'en-US': 'Condition',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                      {
                        name: 'value',
                        title: {
                          type: 'i18n',
                          'zh-CN': '优惠金额（分）',
                          'en-US': 'Value (cents)',
                        },
                        setter: 'NumberSetter',
                        isRequired: true,
                      },
                      {
                        name: 'valueDesc',
                        title: {
                          type: 'i18n',
                          'zh-CN': '优惠文案',
                          'en-US': 'Value text',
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
                        name: 'unitDesc',
                        title: {
                          type: 'i18n',
                          'zh-CN': '单位文案',
                          'en-US': 'Unit',
                        },
                        setter: 'StringSetter',
                      },
                      {
                        name: 'startAt',
                        title: {
                          type: 'i18n',
                          'zh-CN': '开始时间戳（秒）',
                          'en-US': 'Start (seconds)',
                        },
                        setter: 'NumberSetter',
                      },
                      {
                        name: 'endAt',
                        title: {
                          type: 'i18n',
                          'zh-CN': '结束时间戳（秒）',
                          'en-US': 'End (seconds)',
                        },
                        setter: 'NumberSetter',
                      },
                      {
                        name: 'description',
                        title: {
                          type: 'i18n',
                          'zh-CN': '描述',
                          'en-US': 'Description',
                        },
                        setter: 'StringSetter',
                      },
                      {
                        name: 'reason',
                        title: {
                          type: 'i18n',
                          'zh-CN': '不可用原因',
                          'en-US': 'Reason',
                        },
                        setter: 'StringSetter',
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
        name: 'enabledTitle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '可用优惠券列表标题',
            'en-US': 'Title of coupon list',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可用优惠券列表标题',
            'en-US': 'Title of coupon list',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'disabledTitle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '不可用优惠券列表标题',
            'en-US': 'disabledTitle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '不可用优惠券列表标题',
            'en-US': 'Title of disabled coupon list',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'exchangeButtonText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '兑换按钮文字',
            'en-US': 'Exchange button text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '兑换按钮文字',
            'en-US': 'Exchange button text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'exchangeButtonLoading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示兑换按钮加载动画',
            'en-US': 'exchangeButtonLoading',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示兑换按钮加载动画',
            'en-US': 'Whether to show loading in exchange button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'exchangeButtonDisabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用兑换按钮',
            'en-US': 'exchangeButtonDisabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用兑换按钮',
            'en-US': 'Whether to disable exchange button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'exchangeMinLength',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '兑换码最小长度',
            'en-US': 'exchangeMinLength',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '兑换码最小长度',
            'en-US': 'Min length to enable exchange button',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 1,
      },
      {
        name: 'displayedCouponIndex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '滚动至特定优惠券位置',
            'en-US': 'Index of displayed coupon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '滚动至特定优惠券位置',
            'en-US': 'Index of displayed coupon',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'showCloseButton',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示列表底部按钮',
            'en-US': 'showCloseButton',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示列表底部按钮',
            'en-US': 'showCloseButton',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'closeButtonText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列表底部按钮文字',
            'en-US': 'Close button text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列表底部按钮文字',
            'en-US': 'Close button text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'inputPlaceholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框文字提示',
            'en-US': 'Input placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框文字提示',
            'en-US': 'Input placeholder',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'showExchangeBar',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示兑换栏',
            'en-US': 'showExchangeBar',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示兑换栏',
            'en-US': 'showExchangeBar',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'currency',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '货币符号',
            'en-US': 'Currency symbol',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '货币符号',
            'en-US': 'Currency symbol',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'emptyImage',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列表为空时的占位图',
            'en-US': 'emptyImage',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列表为空时的占位图',
            'en-US': 'Placeholder image when list is empty',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'showCount',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示可用 / 不可用数量',
            'en-US': 'showCount',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示可用 / 不可用数量',
            'en-US': 'Whether to show coupon count in tab title',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'list-footer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '优惠券列表底部',
            'en-US': 'Coupon list bottom',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '优惠券列表底部',
            'en-US': 'Coupon list bottom',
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
        name: 'disabled-list-footer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '不可用优惠券列表底部',
            'en-US': 'disabled-list-footer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '不可用优惠券列表底部',
            'en-US': 'Unavailable coupons list bottom',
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
        name: 'list-button',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义底部按钮',
            'en-US': 'Customize the bottom button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义底部按钮',
            'en-US': 'Customize the bottom button',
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
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '优惠券切换回调',
            'en-US': 'Emitted when chosen coupon changed',
          },
          template:
            "onChange(extParams) {\n  // Emitted when chosen coupon changed\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onExchange',
          description: {
            type: 'i18n',
            'zh-CN': '兑换优惠券回调',
            'en-US': 'Emitted when exchanging coupon',
          },
          template:
            "onExchange(extParams) {\n  // Emitted when exchanging coupon\n  console.log('onExchange', extParams)\n}",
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
        'zh-CN': '优惠券',
        'en-US': 'Coupon',
      },
      screenshot: './screenshots/coupon-list.webp',
      schema: {
        componentName: 'VanCouponList',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
