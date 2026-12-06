import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (sku); see https://vant-ui.github.io/vant/v2/#/zh-CN/sku
const meta = {
  componentName: 'VanSku',
  title: {
    type: 'i18n',
    'zh-CN': '商品规格',
    'en-US': 'Sku',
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
  docUrl: 'https://vant-ui.github.io/vant/v2/#/zh-CN/sku',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示商品规格弹窗',
            'en-US': 'Whether to show sku',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示商品规格弹窗',
            'en-US': 'Whether to show sku',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'sku',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '商品 sku 数据',
            'en-US': 'Sku data',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '商品 sku 数据',
            'en-US': 'Sku data',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'goods',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '商品信息',
            'en-US': 'Goods info',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '商品信息',
            'en-US': 'Goods info',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'goodsId',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '商品 id',
            'en-US': 'Goods id',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '商品 id',
            'en-US': 'Goods id',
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
        name: 'priceTag',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '显示在价格后面的标签',
            'en-US': 'Tag behind the price',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '显示在价格后面的标签',
            'en-US': 'Tag behind the price',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'hideStock',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示商品剩余库存',
            'en-US': 'Whether to hide stock',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示商品剩余库存',
            'en-US': 'Whether to hide stock',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'hideQuotaText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示限购提示',
            'en-US': 'hideQuotaText',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示限购提示',
            'en-US': 'Whether to hide quota text',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'hideSelectedText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否隐藏已选提示',
            'en-US': 'hideSelectedText',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否隐藏已选提示',
            'en-US': 'Whether to hide selected text',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'stockThreshold',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '库存阈值',
            'en-US': 'Stock threshold',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '库存阈值。低于这个值会把库存数高亮显示',
            'en-US': 'stock threshold',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'showAddCartBtn',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示加入购物车按钮',
            'en-US': 'showAddCartBtn',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示加入购物车按钮',
            'en-US': 'Whether to show cart button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'buyText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '购买按钮文字',
            'en-US': 'Buy button text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '购买按钮文字',
            'en-US': 'Buy button text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'addCartText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '加入购物车按钮文字',
            'en-US': 'Add cart button text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '加入购物车按钮文字',
            'en-US': 'Add cart button text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'quota',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '限购数',
            'en-US': 'Quota',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '限购数，0 表示不限购',
            'en-US': 'Quota (0 as no limit)',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'quotaUsed',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '已经购买过的数量',
            'en-US': 'Used quota',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '已经购买过的数量',
            'en-US': 'Used quota',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'resetStepperOnHide',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '隐藏时重置选择的商品数量',
            'en-US': 'resetStepperOnHide',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '隐藏时重置选择的商品数量',
            'en-US': 'Whether to reset stepper when hide',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'resetSelectedSkuOnHide',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '隐藏时重置已选择的 sku',
            'en-US': 'resetSelectedSkuOnHide',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '隐藏时重置已选择的 sku',
            'en-US': 'Whether to reset selected sku when hide',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'disableStepperInput',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用步进器输入',
            'en-US': 'disableStepperInput',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用步进器输入',
            'en-US': 'Whether to disable stepper input',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'closeOnClickOverlay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在点击遮罩层后关闭',
            'en-US': 'closeOnClickOverlay',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在点击遮罩层后关闭',
            'en-US': 'Whether to close sku popup when overlay is clicked',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'stepperTitle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数量选择组件左侧文案',
            'en-US': 'Quantity title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '数量选择组件左侧文案',
            'en-US': 'Quantity title',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'customStepperConfig',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '步进器相关自定义配置',
            'en-US': 'Custom stepper related config',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '步进器相关自定义配置',
            'en-US': 'Custom stepper related config',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'messageConfig',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '留言相关配置',
            'en-US': 'Message related config',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '留言相关配置',
            'en-US': 'Message related config',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'getContainer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定挂载的节点',
            'en-US': 'getContainer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定挂载的节点，用法示例',
            'en-US': 'Return the mount node for sku',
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
      {
        name: 'initialSku',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认选中的 sku',
            'en-US': 'initialSku',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认选中的 sku，具体参考高级用法',
            'en-US': 'initialSku',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'showSoldoutSku',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示售罄的 sku',
            'en-US': 'showSoldoutSku',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示售罄的 sku，默认展示并置灰',
            'en-US': 'showSoldoutSku',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'disableSoldoutSku',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用售罄的 sku',
            'en-US': 'disableSoldoutSku',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用售罄的 sku',
            'en-US': 'Whether to disable soldout sku',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'safeAreaInsetBottom',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启底部安全区适配',
            'en-US': 'safeAreaInsetBottom',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启底部安全区适配',
            'en-US': 'Whether to enable bottom safe area adaptation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'startSaleNum',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '起售数量',
            'en-US': 'Minimum quantity',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '起售数量',
            'en-US': 'Minimum quantity',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 1,
      },
      {
        name: 'properties',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '商品属性',
            'en-US': 'Goods properties',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '商品属性',
            'en-US': 'Goods properties',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'skuProperties',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '规格属性 v2.13.7',
            'en-US': 'Sku properties v2',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '规格属性 v2.13.7',
            'en-US': 'Sku properties v2.13.7',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'previewOnClickImage',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在点击商品图片时自动预览',
            'en-US': 'previewOnClickImage',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在点击商品图片时自动预览',
            'en-US': 'Whether to preview image when click goods image',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'showHeaderImage',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示头部图片',
            'en-US': 'showHeaderImage',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示头部图片',
            'en-US': 'Whether to display header image',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'lazyLoad',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启图片懒加载',
            'en-US': 'lazyLoad',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启图片懒加载，须配合 Lazyload 组件使用',
            'en-US':
              'Whether to enable lazy load，should register Lazyload component',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'sku-header',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '商品信息展示区',
            'en-US': 'Custom header',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '商品信息展示区，包含商品图片、名称、价格等信息',
            'en-US': 'Custom header',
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
        name: 'sku-header-price',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义 sku 头部价格展示',
            'en-US': 'Custom header price area',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 sku 头部价格展示',
            'en-US': 'Custom header price area',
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
        name: 'sku-header-origin-price',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义 sku 头部原价展示',
            'en-US': 'sku-header-origin-price',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 sku 头部原价展示',
            'en-US': 'Custom header origin price area',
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
        name: 'sku-header-extra',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '额外 sku 头部区域',
            'en-US': 'Extra header area',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '额外 sku 头部区域',
            'en-US': 'Extra header area',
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
        name: 'sku-header-image-extrav',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'sku-header-image-extrav',
            'en-US': 'sku-header-image-extrav',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 sku 头部图片额外的展示',
            'en-US': 'Custom header image extra area',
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
        name: 'sku-body-top',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'sku 展示区上方的内容',
            'en-US': 'sku-body-top',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'sku 展示区上方的内容，无默认展示内容，按需使用',
            'en-US': 'Custom content before sku-group',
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
        name: 'sku-group',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '商品 sku 展示区',
            'en-US': 'Custom sku',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '商品 sku 展示区',
            'en-US': 'Custom sku',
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
        name: 'extra-sku-group',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '额外商品 sku 展示区',
            'en-US': 'Extra custom content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '额外商品 sku 展示区，一般用不到',
            'en-US': 'Extra custom content',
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
        name: 'sku-stepper',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '商品数量选择区',
            'en-US': 'Custom stepper',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '商品数量选择区',
            'en-US': 'Custom stepper',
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
        name: 'sku-messages',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '商品留言区',
            'en-US': 'Custom messages',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '商品留言区',
            'en-US': 'Custom messages',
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
        name: 'before-sku-messagesv',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '商品留言之前的区域',
            'en-US': 'Area before custom messages',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '商品留言之前的区域',
            'en-US': 'Area before custom messages',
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
        name: 'after-sku-messagesv',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '商品留言之后的区域',
            'en-US': 'Area after custom messages',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '商品留言之后的区域',
            'en-US': 'Area after custom messages',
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
        name: 'sku-actions-top',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '操作按钮区顶部内容',
            'en-US': 'sku-actions-top',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '操作按钮区顶部内容，无默认展示内容，按需使用',
            'en-US': 'Custom content before sku-actions',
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
        name: 'sku-actions',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '操作按钮区',
            'en-US': 'Custom button actions',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '操作按钮区',
            'en-US': 'Custom button actions',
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
          name: 'onAdd-cart',
          description: {
            type: 'i18n',
            'zh-CN': '点击添加购物车回调',
            'en-US': 'Emitted when click cart button',
          },
          template:
            "onAddCart(extParams) {\n  // Emitted when click cart button\n  console.log('onAddCart', extParams)\n}",
        },
        {
          name: 'onBuy-clicked',
          description: {
            type: 'i18n',
            'zh-CN': '点击购买回调',
            'en-US': 'Emitted when click buy button',
          },
          template:
            "onBuyClicked(extParams) {\n  // Emitted when click buy button\n  console.log('onBuyClicked', extParams)\n}",
        },
        {
          name: 'onStepper-change',
          description: {
            type: 'i18n',
            'zh-CN': '购买数量变化时触发',
            'en-US': 'Emitted when stepper value changed',
          },
          template:
            "onStepperChange(extParams) {\n  // Emitted when stepper value changed\n  console.log('onStepperChange', extParams)\n}",
        },
        {
          name: 'onSku-selected',
          description: {
            type: 'i18n',
            'zh-CN': '切换规格类目时触发',
            'en-US': 'Emitted when select sku',
          },
          template:
            "onSkuSelected(extParams) {\n  // Emitted when select sku\n  console.log('onSkuSelected', extParams)\n}",
        },
        {
          name: 'onSku-prop-selected',
          description: {
            type: 'i18n',
            'zh-CN': '切换商品属性时触发',
            'en-US': 'Emitted when select property',
          },
          template:
            "onSkuPropSelected(extParams) {\n  // Emitted when select property\n  console.log('onSkuPropSelected', extParams)\n}",
        },
        {
          name: 'onOpen-preview',
          description: {
            type: 'i18n',
            'zh-CN': '打开商品图片预览时触发',
            'en-US': 'Emitted when open image preview',
          },
          template:
            "onOpenPreview(extParams) {\n  // Emitted when open image preview\n  console.log('onOpenPreview', extParams)\n}",
        },
        {
          name: 'onClose-preview',
          description: {
            type: 'i18n',
            'zh-CN': '关闭商品图片预览时触发',
            'en-US': 'Emitted when close image preview',
          },
          template:
            "onClosePreview(extParams) {\n  // Emitted when close image preview\n  console.log('onClosePreview', extParams)\n}",
        },
        {
          name: 'onSku-reset',
          description: {
            type: 'i18n',
            'zh-CN': '规格和属性被重置时触发',
            'en-US': 'Emitted when reset sku and property',
          },
          template:
            "onSkuReset(extParams) {\n  // Emitted when reset sku and property\n  console.log('onSkuReset', extParams)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      isModal: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '商品规格',
        'en-US': 'Sku',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'VanSku',
        props: {
          show: false,
          sku: {
            tree: [],
            list: [],
            price: '1.00',
            stock_num: 100,
            none_sku: true,
            hide_stock: false,
          },
          goods: {
            picture: 'https://img01.yzcdn.cn/vant/cat.jpeg',
          },
          goodsId: '1',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
