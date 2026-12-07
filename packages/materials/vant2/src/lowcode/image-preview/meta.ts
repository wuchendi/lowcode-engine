import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (image-preview); see https://vant-ui.github.io/vant/v2/#/zh-CN/image-preview
const meta = {
  componentName: 'VanImagePreview',
  title: {
    type: 'i18n',
    'zh-CN': '图片预览',
    'en-US': 'ImagePreview',
  },
  description: {
    type: 'i18n',
    'zh-CN': '图片放大预览，支持函数调用和组件调用两种方式。',
    'en-US': 'ImagePreview',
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
  docUrl: 'https://vant-ui.github.io/vant/v2/#/zh-CN/image-preview',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示图片预览',
            'en-US': 'v-model',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示图片预览',
            'en-US': 'Whether to show the image preview',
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
        name: 'asyncClose',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启异步关闭',
            'en-US': 'asyncClose',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启异步关闭',
            'en-US': 'Whether to enable async close',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
            'en-US': 'closeIconPosition',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '关闭图标位置，可选值为top-leftbottom-left bottom-right',
            'en-US':
              'Close icon position，can be set to top-left bottom-left bottom-right',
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
            'en-US': 'Return the mount node for ImagePreview',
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
        props: {
          images: ['https://img01.yzcdn.cn/vant/cat.jpeg'],
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
