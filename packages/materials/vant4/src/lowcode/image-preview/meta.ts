import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (image-preview); see https://vant-ui.github.io/vant/#/zh-CN/image-preview
const meta = {
  componentName: 'VanImagePreview',
  title: {
    type: 'i18n',
    'zh-CN': '图片预览',
    'en-US': 'ImagePreview',
  },
  description: {
    type: 'i18n',
    'zh-CN': '图片放大预览，支持组件调用和函数调用两种方式。',
    'en-US':
      'Used to zoom in and preview the picture, and it supports two methods: function call and component call.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '展示组件',
    'en-US': 'Display Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/image-preview',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model:show',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示图片预览',
            'en-US': 'Whether to show ImagePreview',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示图片预览',
            'en-US': 'Whether to show ImagePreview',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'images',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '需要预览的图片 URL 数组',
            'en-US': 'Images URL list',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '需要预览的图片 URL 数组',
            'en-US': 'Images URL list',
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
        name: 'startPosition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图片预览起始位置索引',
            'en-US': 'Start position',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图片预览起始位置索引',
            'en-US': 'Start position',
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
        name: 'swipeDuration',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '动画时长',
            'en-US': 'Animation duration',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '动画时长，单位为 ms',
            'en-US': 'Animation duration (ms)',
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
        defaultValue: '300',
      },
      {
        name: 'showIndex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示页码',
            'en-US': 'Whether to show index',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示页码',
            'en-US': 'Whether to show index',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'showIndicators',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示轮播指示器',
            'en-US': 'Whether to show indicators',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示轮播指示器',
            'en-US': 'Whether to show indicators',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'loop',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启循环播放',
            'en-US': 'Whether to enable loop',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启循环播放',
            'en-US': 'Whether to enable loop',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'doubleScale',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否启用双击缩放手势',
            'en-US': 'doubleScale',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否启用双击缩放手势，禁用后，点击时会立即关闭图片预览',
            'en-US':
              'Whether to enable double tap zoom gesture. When disabled, the image preview will be closed immediately upon clicking',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'beforeClose',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '关闭前的回调函数',
            'en-US': 'Callback function before close',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '关闭前的回调函数，返回 false 可阻止关闭，支持返回 Promise',
            'en-US': 'Callback function before close',
          },
        },
        setter: [
          {
            componentName: 'NumberSetter',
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
        name: 'closeOnPopstate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在页面回退时自动关闭',
            'en-US': 'closeOnPopstate',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在页面回退时自动关闭',
            'en-US': 'Whether to close when popstate',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'closeOnClickImage',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在点击图片后关闭图片预览',
            'en-US': 'closeOnClickImage',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在点击图片后关闭图片预览',
            'en-US': 'Whether to close when image is clicked',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'closeOnClickOverlay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'closeOnClickOverlay',
            'en-US': 'closeOnClickOverlay',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在点击遮罩层后关闭图片预览',
            'en-US': 'Whether to close when overlay is clicked',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'vertical',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启纵向手势滑动',
            'en-US': 'vertical',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启纵向手势滑动',
            'en-US': 'Whether to enable vertical gesture sliding',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'className',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义类名',
            'en-US': 'Custom className',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义类名',
            'en-US': 'Custom className (apply to Popup in image preview)',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'maxZoom',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '手势缩放时',
            'en-US': 'Max zoom',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '手势缩放时，最大缩放比例',
            'en-US': 'Max zoom',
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
        defaultValue: '3',
      },
      {
        name: 'minZoom',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '手势缩放时',
            'en-US': 'Min zoom',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '手势缩放时，最小缩放比例',
            'en-US': 'Min zoom',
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
        name: 'closeable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示关闭图标',
            'en-US': 'closeable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示关闭图标',
            'en-US': 'Whether to show close icon',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'closeIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '关闭图标名称或图片链接',
            'en-US': 'Close icon name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '关闭图标名称或图片链接',
            'en-US': 'Close icon name',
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
        defaultValue: 'clear',
      },
      {
        name: 'closeIconPosition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '关闭图标位置',
            'en-US': 'Close icon position',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '关闭图标位置，可选值为 top-leftbottom-left bottom-right',
            'en-US':
              'Close icon position, can be set to top-left bottom-left bottom-right',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'top-left',
                value: 'top-left',
              },
              {
                title: 'bottom-left',
                value: 'bottom-left',
              },
              {
                title: 'bottom-right',
                value: 'bottom-right',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'top-right',
      },
      {
        name: 'transition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '动画类名',
            'en-US': 'Transition',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '动画类名，等价于 transition 的 name 属性',
            'en-US': 'Transition, equivalent to name prop of transition',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'van-fade',
      },
      {
        name: 'overlayClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义遮罩层类名',
            'en-US': 'Custom overlay class',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义遮罩层类名',
            'en-US': 'Custom overlay class',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'overlayStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义遮罩层样式',
            'en-US': 'Custom overlay style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义遮罩层样式',
            'en-US': 'Custom overlay style',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'teleport',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定挂载的节点',
            'en-US': 'teleport',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定挂载的节点，等同于 Teleport 组件的 to 属性',
            'en-US':
              'Specifies a target element where ImagePreview will be mounted',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'index',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义页码内容',
            'en-US': 'Custom index',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义页码内容',
            'en-US': 'Custom index',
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
            'en-US': 'cover',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义覆盖在图片预览上方的内容',
            'en-US': 'Custom content that covers the image preview',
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
        name: 'image',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义图片内容',
            'en-US': 'Custom image content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义图片内容',
            'en-US': 'Custom image content',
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
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': '关闭时触发',
            'en-US': 'Emitted when closing ImagePreview',
          },
          template:
            "onClose(extParams) {\n  // Emitted when closing ImagePreview\n  console.log('onClose', extParams)\n}",
        },
        {
          name: 'onClosed',
          description: {
            type: 'i18n',
            'zh-CN': '关闭且且动画结束后触发',
            'en-US': 'Emitted when ImagePreview is closed',
          },
          template:
            "onClosed(extParams) {\n  // Emitted when ImagePreview is closed\n  console.log('onClosed', extParams)\n}",
        },
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '切换当前图片时触发',
            'en-US': 'Emitted when current image changed',
          },
          template:
            "onChange(extParams) {\n  // Emitted when current image changed\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onScale',
          description: {
            type: 'i18n',
            'zh-CN': '缩放当前图片时触发',
            'en-US': 'Emitted when scaling current image',
          },
          template:
            "onScale(extParams) {\n  // Emitted when scaling current image\n  console.log('onScale', extParams)\n}",
        },
        {
          name: 'onLongPress',
          description: {
            type: 'i18n',
            'zh-CN': '长按当前图片时触发',
            'en-US': 'Emitted when long press current image',
          },
          template:
            "onLongPress(extParams) {\n  // Emitted when long press current image\n  console.log('onLongPress', extParams)\n}",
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
        'zh-CN': '图片预览',
        'en-US': 'ImagePreview',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'VanImagePreview',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
