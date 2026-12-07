import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (watermark); see https://vant-ui.github.io/vant/#/zh-CN/watermark
const meta = {
  componentName: 'VanWatermark',
  title: {
    type: 'i18n',
    'zh-CN': '水印',
    'en-US': 'Watermark',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '在页面上添加特定的文字或图案作为水印，可用于防止信息盗用。请升级 vant 到 >= 4.2.0 版本来使用该组件。',
    'en-US':
      'Add specific text or patterns on the page as watermarks, which can be used to prevent information theft. Please upgrade vant to >= v4.2.0 before using this component.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/watermark',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'width',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '水印宽度',
            'en-US': 'Watermark width',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '水印宽度',
            'en-US': 'Watermark width',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 100,
      },
      {
        name: 'height',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '水印高度',
            'en-US': 'Watermark height',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '水印高度',
            'en-US': 'Watermark height',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 100,
      },
      {
        name: 'zIndex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '水印的 z-index',
            'en-US': "Watermark's z-index",
          },
          tip: {
            type: 'i18n',
            'zh-CN': '水印的 z-index',
            'en-US': "Watermark's z-index",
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
        defaultValue: '100',
      },
      {
        name: 'content',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文字水印的内容',
            'en-US': 'Text watermark content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文字水印的内容',
            'en-US': 'Text watermark content',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'image',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图片水印的内容',
            'en-US': 'Image watermark content',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '图片水印的内容，如果与 content 同时传入，优先使用图片水印',
            'en-US':
              'Image watermark content. If content and image are passed at the same time, use the image watermark first',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'rotate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '水印的旋转角度',
            'en-US': 'Watermark rotation angle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '水印的旋转角度',
            'en-US': 'Watermark rotation angle',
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
        defaultValue: '-22',
      },
      {
        name: 'fullPage',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '水印是否全屏显示',
            'en-US': 'fullPage',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '水印是否全屏显示',
            'en-US': 'Whether to display the watermark in full screen',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'gapX',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '水印之间的水平间隔',
            'en-US': 'gapX',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '水印之间的水平间隔',
            'en-US': 'Horizontal spacing between watermarks',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'gapY',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '水印之间的垂直间隔',
            'en-US': 'gapY',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '水印之间的垂直间隔',
            'en-US': 'Vertical spacing between watermarks',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'textColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文字水印的颜色',
            'en-US': 'Color of text watermark',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文字水印的颜色',
            'en-US': 'Color of text watermark',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#dcdee0',
      },
      {
        name: 'opacity',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '水印的透明度',
            'en-US': 'Opacity of watermark',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '水印的透明度',
            'en-US': 'Opacity of watermark',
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
        'zh-CN': '水印',
        'en-US': 'Watermark',
      },
      screenshot: './screenshots/watermark.webp',
      schema: {
        componentName: 'VanWatermark',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
