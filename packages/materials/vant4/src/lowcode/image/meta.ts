import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (image); see https://vant-ui.github.io/vant/#/zh-CN/image
const meta = {
  componentName: 'VanImage',
  title: {
    type: 'i18n',
    'zh-CN': '图片',
    'en-US': 'Image',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '增强版的 img 标签，提供多种图片填充模式，支持图片懒加载、加载中提示、加载失败提示。',
    'en-US':
      'Enhanced img tag with multiple image fill modes, support for image lazy loading, loading hint, loading failure hint.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '基础组件',
    'en-US': 'Basic Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/image',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'src',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图片链接',
            'en-US': 'Src',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图片链接',
            'en-US': 'Src',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'fit',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图片填充模式',
            'en-US': 'Fit mode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图片填充模式，等同于原生的 object-fit 属性',
            'en-US': 'Fit mode, same as object-fit',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'fill',
      },
      {
        name: 'position',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图片位置',
            'en-US': 'Position',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '图片位置，等同于原生的 object-position 属性，可选值为 top right bottom left 或 string',
            'en-US':
              'Position, same as object-position, can be set to top right bottom left or string',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'top',
                value: 'top',
              },
              {
                title: 'right',
                value: 'right',
              },
              {
                title: 'bottom',
                value: 'bottom',
              },
              {
                title: 'left',
                value: 'left',
              },
              {
                title: 'string',
                value: 'string',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'center',
      },
      {
        name: 'alt',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '替代文本',
            'en-US': 'Alt',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '替代文本',
            'en-US': 'Alt',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'width',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '宽度',
            'en-US': 'Width',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '宽度，默认单位为 px',
            'en-US': 'Width',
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
        name: 'height',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '高度',
            'en-US': 'Height',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '高度，默认单位为 px',
            'en-US': 'Height',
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
        name: 'radius',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '圆角大小',
            'en-US': 'Border Radius',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '圆角大小，默认单位为 px',
            'en-US': 'Border Radius',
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
        defaultValue: '0',
      },
      {
        name: 'round',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示为圆形',
            'en-US': 'Whether to be round',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示为圆形',
            'en-US': 'Whether to be round',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'block',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否将根节点设置为块级元素',
            'en-US': 'block',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否将根节点设置为块级元素，默认情况下为 inline-block 元素',
            'en-US': 'Whether the root node is a block element',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
              'Whether to enable lazy load, should register Lazyload component',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'showError',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示图片加载失败提示',
            'en-US': 'showError',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示图片加载失败提示',
            'en-US': 'Whether to show error placeholder',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'showLoading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示图片加载中提示',
            'en-US': 'showLoading',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示图片加载中提示',
            'en-US': 'Whether to show loading placeholder',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'errorIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'errorIcon',
            'en-US': 'Error icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '失败时提示的图标名称或图片链接，等同于 Icon 组件的 name 属性',
            'en-US': 'Error icon',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'photo-fail',
      },
      {
        name: 'loadingIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'loadingIcon',
            'en-US': 'Loading icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '加载时提示的图标名称或图片链接，等同于 Icon 组件的 name 属性',
            'en-US': 'Loading icon',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'photo',
      },
      {
        name: 'iconSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '加载图标和失败图标的大小',
            'en-US': 'Icon size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '加载图标和失败图标的大小',
            'en-US': 'Icon size',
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
        defaultValue: '32px',
      },
      {
        name: 'iconPrefix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标类名前缀',
            'en-US': 'Icon className prefix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标类名前缀，等同于 Icon 组件的 class-prefix 属性',
            'en-US': 'Icon className prefix',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'van-icon',
      },
      {
        name: 'crossorigin',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'crossorigin',
            'en-US': 'Same as crossorigin',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '等同于原生的 crossorigin 属性',
            'en-US': 'same as crossorigin',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'referrerpolicy',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'referrerpolicy',
            'en-US': 'Same as referrerpolicy',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '等同于原生的 referrerpolicy 属性',
            'en-US': 'same as referrerpolicy',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'decoding',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'decoding',
            'en-US': 'Same as decoding',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '等同于原生的 decoding 属性',
            'en-US': 'same as decoding',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'contain',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'contain',
            'en-US': 'Keep aspect ratio',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'contain',
            'en-US':
              'Keep aspect ratio, fully display the long side of the image',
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
        name: 'cover',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'cover',
            'en-US': 'Keep aspect ratio',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'cover',
            'en-US':
              'Keep aspect ratio, fully display the short side of the image, cutting the long side',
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
        name: 'fill',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'fill',
            'en-US': 'fill',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'fill',
            'en-US': 'Stretch and resize image to fill the content box',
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
        name: 'none',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'none',
            'en-US': 'Not resize image',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'none',
            'en-US': 'Not resize image',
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
        name: 'scale-down',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'scale-down',
            'en-US': 'scale-down',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'scale-down',
            'en-US': 'Take the smaller of none or contain',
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
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义加载中的提示内容',
            'en-US': 'Custom loading placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义加载中的提示内容',
            'en-US': 'Custom loading placeholder',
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
        name: 'error',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义加载失败时的提示内容',
            'en-US': 'Custom error placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义加载失败时的提示内容',
            'en-US': 'Custom error placeholder',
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
            'zh-CN': '点击图片时触发',
            'en-US': 'Emitted when image is clicked',
          },
          template:
            "onClick(extParams) {\n  // Emitted when image is clicked\n  console.log('onClick', extParams)\n}",
        },
        {
          name: 'onLoad',
          description: {
            type: 'i18n',
            'zh-CN': '图片加载完毕时触发',
            'en-US': 'Emitted when image loaded',
          },
          template:
            "onLoad(extParams) {\n  // Emitted when image loaded\n  console.log('onLoad', extParams)\n}",
        },
        {
          name: 'onError',
          description: {
            type: 'i18n',
            'zh-CN': '图片加载失败时触发',
            'en-US': 'Emitted when image load failed',
          },
          template:
            "onError(extParams) {\n  // Emitted when image load failed\n  console.log('onError', extParams)\n}",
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
        'zh-CN': '图片',
        'en-US': 'Image',
      },
      screenshot: './screenshots/image.webp',
      schema: {
        componentName: 'VanImage',
        props: {
          src: 'https://img01.yzcdn.cn/vant/cat.jpeg',
          width: '100px',
          height: '100px',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
