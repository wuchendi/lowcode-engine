import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (card); see https://vant-ui.github.io/vant/#/zh-CN/card
const meta = {
  componentName: 'VanCard',
  title: {
    type: 'i18n',
    'zh-CN': '商品卡片',
    'en-US': 'Card',
  },
  description: {
    type: 'i18n',
    'zh-CN': '商品卡片，用于展示商品的图片、价格等信息。',
    'en-US': 'Used to display product pictures, prices and other information.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/card',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'thumb',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '左侧图片 URL',
            'en-US': 'Left thumb image URL',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '左侧图片 URL',
            'en-US': 'Left thumb image URL',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标题',
            'en-US': 'Title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题',
            'en-US': 'Title',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'desc',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '描述',
            'en-US': 'Description',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '描述',
            'en-US': 'Description',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'tag',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图片角标',
            'en-US': 'Tag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图片角标',
            'en-US': 'Tag',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'num',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '商品数量',
            'en-US': 'Number',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '商品数量',
            'en-US': 'number',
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
        name: 'price',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '商品价格',
            'en-US': 'Price',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '商品价格',
            'en-US': 'Price',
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
        name: 'originPrice',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '商品划线原价',
            'en-US': 'Origin price',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '商品划线原价',
            'en-US': 'Origin price',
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
        name: 'centered',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '内容是否垂直居中',
            'en-US': 'centered',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '内容是否垂直居中',
            'en-US': 'Whether content vertical centered',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
        name: 'thumbLink',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '点击左侧图片后跳转的链接地址',
            'en-US': 'Thumb link URL',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '点击左侧图片后跳转的链接地址',
            'en-US': 'Thumb link URL',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
              'Whether to enable thumb lazy load, should register Lazyload component',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'origin-price',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义商品原价',
            'en-US': 'Custom origin price',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义商品原价',
            'en-US': 'Custom origin price',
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
        name: 'price-top',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义价格上方区域',
            'en-US': 'Custom price top',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义价格上方区域',
            'en-US': 'Custom price top',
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
        name: 'bottom',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义价格下方区域',
            'en-US': 'Custom price bottom',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义价格下方区域',
            'en-US': 'Custom price bottom',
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
        name: 'tags',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义描述下方标签区域',
            'en-US': 'Custom tags',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义描述下方标签区域',
            'en-US': 'Custom tags',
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
        name: 'footer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义右下角内容',
            'en-US': 'Custom footer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义右下角内容',
            'en-US': 'Custom footer',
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
            'en-US': 'Emitted when component is clicked',
          },
          template:
            "onClick(extParams) {\n  // Emitted when component is clicked\n  console.log('onClick', extParams)\n}",
        },
        {
          name: 'onClickThumb',
          description: {
            type: 'i18n',
            'zh-CN': '点击自定义图片时触发',
            'en-US': 'Emitted when thumb is clicked',
          },
          template:
            "onClickThumb(extParams) {\n  // Emitted when thumb is clicked\n  console.log('onClickThumb', extParams)\n}",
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
        'zh-CN': '商品卡片',
        'en-US': 'Card',
      },
      screenshot: './screenshots/card.webp',
      schema: {
        componentName: 'VanCard',
        props: {},
        children: [
          {
            componentName: 'div',
            props: {},
            children: '卡片内容',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
