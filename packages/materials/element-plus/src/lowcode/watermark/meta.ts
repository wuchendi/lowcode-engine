import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (watermark); see https://element-plus.org/zh-CN/component/watermark.html
const meta = {
  componentName: 'ElWatermark',
  title: {
    type: 'i18n',
    'zh-CN': '水印',
    'en-US': 'Watermark',
  },
  description: {
    type: 'i18n',
    'zh-CN': '在页面上添加文本或图片等水印信息',
    'en-US': 'Add specific text or patterns to the page.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '其他',
    'en-US': 'Others',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/watermark.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'width',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '水印的宽度',
            'en-US': 'width',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '水印的宽度， content 的默认值是它自己的宽度',
            'en-US':
              'The width of the watermark, the default value of content is its own width',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 120,
      },
      {
        name: 'height',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '水印的高度',
            'en-US': 'height',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '水印的高度， content 的默认值是它自己的高度',
            'en-US':
              'The height of the watermark, the default value of content is its own height',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 64,
      },
      {
        name: 'rotate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '水印的旋转角度',
            'en-US': 'rotate',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '水印的旋转角度, 单位 °',
            'en-US': 'When the watermark is drawn, the rotation Angle, unit °',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: -22,
      },
      {
        name: 'zIndex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '水印元素的z-index值',
            'en-US': 'zIndex',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '水印元素的z-index值',
            'en-US': 'The z-index of the appended watermark element',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 9,
      },
      {
        name: 'image',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '水印图片',
            'en-US': 'Image source',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '水印图片，建议使用 2x 或 3x 图像',
            'en-US':
              'Image source, it is recommended to export 2x or 3x image, high priority',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'content',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '水印文本内容',
            'en-US': 'Watermark text content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '水印文本内容',
            'en-US': 'Watermark text content',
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
        name: 'font',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文字样式',
            'en-US': 'Text style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文字样式',
            'en-US': 'Text style',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'gap',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '水印之间的间距',
            'en-US': 'The spacing between watermarks',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '水印之间的间距',
            'en-US': 'The spacing between watermarks',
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
      },
      {
        name: 'offset',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'offset',
            'en-US': 'offset',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '水印从容器左上角的偏移默认值为 gap/2',
            'en-US':
              'The offset of the watermark from the upper left corner of the container. The default is gap/2',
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
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [],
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
        'zh-CN': '水印',
        'en-US': 'Watermark',
      },
      screenshot: './screenshots/watermark.webp',
      schema: {
        componentName: 'ElWatermark',
        props: {
          content: '水印',
        },
        children: [
          {
            componentName: 'div',
            props: {
              style: {
                height: '120px',
                padding: '16px',
              },
            },
            children: '内容',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
