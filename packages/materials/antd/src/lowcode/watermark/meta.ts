import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (watermark); see https://ant.design/components/watermark-cn
const meta = {
  componentName: 'Watermark',
  title: {
    type: 'i18n',
    'zh-CN': '水印',
    'en-US': 'Watermark',
  },
  description: {
    type: 'i18n',
    'zh-CN': '给页面的某个区域加上水印。',
    'en-US': 'Add specific text or patterns to the page.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '反馈',
    'en-US': 'Feedback',
  },
  docUrl: 'https://ant.design/components/watermark-cn',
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
            'zh-CN': '水印的宽度，content 的默认值为自身的宽度',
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
            'zh-CN': '水印的高度，content 的默认值为自身的高度',
            'en-US':
              'The height of the watermark, the default value of content is its own height',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 64,
      },
      {
        name: 'inherit',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'inherit',
            'en-US': 'inherit',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否将水印传导给弹出组件如 Modal、Drawer',
            'en-US':
              'Pass the watermark to the pop-up component such as Modal, Drawer',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'rotate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '水印绘制时',
            'en-US': 'rotate',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '水印绘制时，旋转的角度，单位 °',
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
            'zh-CN': '追加的水印元素的 z-index',
            'en-US': 'The z-index of the appended watermark element',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 999,
      },
      {
        name: 'image',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图片源',
            'en-US': 'Image source',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '图片源，建议导出 2 倍或 3 倍图，优先级高 (支持 base64 格式)',
            'en-US':
              'Image source, it is recommended to export 2x or 3x image, high priority (support base64 format)',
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
            'zh-CN': '水印文字内容',
            'en-US': 'Watermark text content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '水印文字内容',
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
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'Font',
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
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'offset',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '水印距离容器左上角的偏移量',
            'en-US': 'offset',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '水印距离容器左上角的偏移量，默认为 gap/2',
            'en-US':
              'The offset of the watermark from the upper left corner of the container. The default is gap/2',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onRemove',
          description: {
            type: 'i18n',
            'zh-CN': '水印因 DOM 变更被移除时触发的回调',
            'en-US': 'Callback when the watermark is removed by DOM mutation',
          },
          template:
            "onRemove(...args) {\n  // Callback when the watermark is removed by DOM mutation\n  console.log('onRemove', ...args)\n}",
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
        'zh-CN': '水印',
        'en-US': 'Watermark',
      },
      screenshot: './screenshots/watermark.webp',
      schema: {
        componentName: 'Watermark',
        props: {
          content: '水印',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
