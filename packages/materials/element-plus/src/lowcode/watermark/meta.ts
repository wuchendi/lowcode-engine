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
            'zh-CN': 'width',
            'en-US': 'width',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'The width of the watermark, the default value of content is its own width',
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
            'zh-CN': 'height',
            'en-US': 'height',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'The height of the watermark, the default value of content is its own height',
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
            'zh-CN': 'rotate',
            'en-US': 'rotate',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'When the watermark is drawn, the rotation Angle, unit °',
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
            'zh-CN': 'zIndex',
            'en-US': 'zIndex',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'The z-index of the appended watermark element',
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
            'zh-CN': 'image',
            'en-US': 'Image source',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'Image source, it is recommended to export 2x or 3x image, high priority',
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
            'zh-CN': 'content',
            'en-US': 'Watermark text content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Watermark text content',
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
        defaultValue: 'Element Plus',
      },
      {
        name: 'font',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'font',
            'en-US': 'Text style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Text style',
            'en-US': 'Text style',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
        defaultValue: 'Font',
      },
      {
        name: 'gap',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'gap',
            'en-US': 'The spacing between watermarks',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'The spacing between watermarks',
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
            'zh-CN':
              'The offset of the watermark from the upper left corner of the container. The default is gap/2',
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
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '水印',
        'en-US': 'Watermark',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'ElWatermark',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
