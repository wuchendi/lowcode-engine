import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (coupon-list); see https://vant-ui.github.io/vant/v2/#/zh-CN/coupon-list
const meta = {
  componentName: 'VanCouponCell',
  title: {
    type: 'i18n',
    'zh-CN': '优惠券 CouponCell',
    'en-US': 'Coupon CouponCell',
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
  docUrl: 'https://vant-ui.github.io/vant/v2/#/zh-CN/coupon-list',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '单元格标题',
            'en-US': 'Cell title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '单元格标题',
            'en-US': 'Cell title',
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
            'en-US': 'Index of chosen coupon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前选中优惠券的索引',
            'en-US': 'Index of chosen coupon',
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
        defaultValue: '-1',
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
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'editable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '能否切换优惠券',
            'en-US': 'Cell editable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '能否切换优惠券',
            'en-US': 'Cell editable',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'border',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示内边框',
            'en-US': 'border',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示内边框',
            'en-US': 'Whether to show inner border',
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
    ],
    supports: {
      style: true,
      className: true,
      events: [],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '优惠券 CouponCell',
        'en-US': 'Coupon CouponCell',
      },
      screenshot: './screenshots/coupon-cell.webp',
      schema: {
        componentName: 'VanCouponCell',
        props: {
          title: '优惠券',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
