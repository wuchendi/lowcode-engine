import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (qr-code); see https://ant.design/components/qr-code-cn
const meta = {
  componentName: 'QRCode',
  title: {
    type: 'i18n',
    'zh-CN': '二维码',
    'en-US': 'QRCode',
  },
  description: {
    type: 'i18n',
    'zh-CN': '能够将文本转换生成二维码的组件，支持自定义配色和 Logo 配置。',
    'en-US':
      'Components that can convert text into QR codes, and support custom color and logo.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data Display',
  },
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
            'en-US': 'Scanned text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '扫描后的文本',
            'en-US': 'scanned text',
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
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '渲染类型',
            'en-US': 'Render type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '渲染类型',
            'en-US': 'render type',
          },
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
            'en-US': 'Include image url',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '二维码中图片的地址（目前只支持图片地址）',
            'en-US': 'include image url (only image link are supported)',
          },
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
            'en-US': 'QRCode size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '二维码大小',
            'en-US': 'QRCode size',
          },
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
            'en-US': 'Include image size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '二维码中图片的大小',
            'en-US': 'include image size',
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
        defaultValue: 40,
      },
      {
        name: 'color',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '二维码颜色',
            'en-US': 'QRCode Color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '二维码颜色',
            'en-US': 'QRCode Color',
          },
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
            'en-US': 'QRCode Background Color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '二维码背景颜色',
            'en-US': 'QRCode Background Color',
          },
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
            'en-US': 'Quiet zone size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '留白（安静区）大小（单位为模块数），0 表示无留白',
            'en-US': 'Quiet zone size (in modules). 0 means no margin',
          },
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
            'en-US': 'Whether has border style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否有边框',
            'en-US': 'Whether has border style',
          },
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
            'en-US': 'Error Code Level',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '二维码纠错等级',
            'en-US': 'Error Code Level',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'L',
                value: 'L',
              },
              {
                title: 'M',
                value: 'M',
              },
              {
                title: 'Q',
                value: 'Q',
              },
              {
                title: 'H',
                value: 'H',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'M',
      },
      {
        name: 'boostLevel',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '如果启用',
            'en-US': 'If enabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '如果启用，自动提升纠错等级，结果的纠错级别可能会高于指定的纠错级别',
            'en-US':
              'If enabled, the Error Correction Level of the result may be higher than the specified Error Correction Level',
          },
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
            'en-US': 'QRCode status',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '二维码状态',
            'en-US': 'QRCode status',
          },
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
            'en-US': 'Custom status render',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义状态渲染器',
            'en-US': 'custom status render',
          },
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
      title: {
        type: 'i18n',
        'zh-CN': '二维码',
        'en-US': 'QRCode',
      },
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
