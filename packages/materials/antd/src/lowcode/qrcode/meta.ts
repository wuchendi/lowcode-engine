import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (qr-code); see https://ant.design/components/qr-code-cn
const meta = {
  componentName: 'QRCode',
  title: '二维码',
  group: 'Ant Design 组件',
  category: '数据展示',
  docUrl: 'https://ant.design/components/qr-code-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '扫描后的文本',
            'en-US': 'value',
          },
          tip: '扫描后的文本',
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
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '渲染类型',
            'en-US': 'type',
          },
          tip: '渲染类型',
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'canvas',
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '二维码中图片的地址',
            'en-US': 'icon',
          },
          tip: '二维码中图片的地址（目前只支持图片地址）',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '二维码大小',
            'en-US': 'size',
          },
          tip: '二维码大小',
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 160,
      },
      {
        name: 'iconSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '二维码中图片的大小',
            'en-US': 'iconSize',
          },
          tip: '二维码中图片的大小',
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
        defaultValue: 40,
      },
      {
        name: 'color',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '二维码颜色',
            'en-US': 'color',
          },
          tip: '二维码颜色',
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#000',
      },
      {
        name: 'bgColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '二维码背景颜色',
            'en-US': 'bgColor',
          },
          tip: '二维码背景颜色',
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: 'transparent',
      },
      {
        name: 'marginSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '留白',
            'en-US': 'marginSize',
          },
          tip: '留白（安静区）大小（单位为模块数），0 表示无留白',
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'bordered',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否有边框',
            'en-US': 'bordered',
          },
          tip: '是否有边框',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'errorLevel',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '二维码纠错等级',
            'en-US': 'errorLevel',
          },
          tip: '二维码纠错等级',
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'M',
      },
      {
        name: 'boostLevel',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '如果启用',
            'en-US': 'boostLevel',
          },
          tip: '如果启用，自动提升纠错等级，结果的纠错级别可能会高于指定的纠错级别',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'status',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '二维码状态',
            'en-US': 'status',
          },
          tip: '二维码状态',
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'active',
      },
      {
        name: 'statusRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义状态渲染器',
            'en-US': 'statusRender',
          },
          tip: '自定义状态渲染器',
        },
        setter: [
          {
            componentName: 'FunctionSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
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
      title: '二维码',
      screenshot: './screenshots/qrcode.webp',
      schema: {
        componentName: 'QRCode',
        props: {
          value: 'https://ant.design',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
