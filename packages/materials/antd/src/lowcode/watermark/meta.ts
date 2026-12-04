import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (watermark); see https://ant.design/components/watermark-cn
const meta = {
  componentName: 'Watermark',
  title: '水印',
  group: 'Ant Design 组件',
  category: '反馈',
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
          tip: '水印的宽度，content 的默认值为自身的宽度',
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
          tip: '水印的高度，content 的默认值为自身的高度',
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
          tip: '是否将水印传导给弹出组件如 Modal、Drawer',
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
          tip: '水印绘制时，旋转的角度，单位 °',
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
          tip: '追加的水印元素的 z-index',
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
            'en-US': 'image',
          },
          tip: '图片源，建议导出 2 倍或 3 倍图，优先级高 (支持 base64 格式)',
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
            'en-US': 'content',
          },
          tip: '水印文字内容',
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
            'en-US': 'font',
          },
          tip: '文字样式',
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
            'en-US': 'gap',
          },
          tip: '水印之间的间距',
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
          tip: '水印距离容器左上角的偏移量，默认为 gap/2',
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
          description: '水印因 DOM 变更被移除时触发的回调',
          template:
            "onRemove(...args) {\n  // 水印因 DOM 变更被移除时触发的回调\n  console.log('onRemove', ...args)\n}",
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
      title: '水印',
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
