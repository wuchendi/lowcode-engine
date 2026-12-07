import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (qrcode); see https://antdv.com/components/qrcode-cn
const meta = {
  componentName: 'AQRCode',
  title: {
    type: 'i18n',
    'zh-CN': '二维码',
    'en-US': 'QRCode',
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
  docUrl: 'https://antdv.com/components/qrcode-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '扫描后的地址',
            'en-US': 'Scanned link',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '扫描后的地址',
            'en-US': 'scanned link',
          },
        },
        setter: 'StringSetter',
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
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'canvas',
                value: 'canvas',
              },
              {
                title: 'svg',
                value: 'svg',
              },
            ],
          },
        },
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
        setter: 'NumberSetter',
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
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'active',
                value: 'active',
              },
              {
                title: 'expired',
                value: 'expired',
              },
              {
                title: 'loading',
                value: 'loading',
              },
              {
                title: 'scanned',
                value: 'scanned',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'active',
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onRefresh',
          description: {
            type: 'i18n',
            'zh-CN': '点击"点击刷新"的回调',
            'en-US': 'callback',
          },
          template:
            "onRefresh(extParams) {\n  // callback\n  console.log('onRefresh', extParams)\n}",
        },
      ],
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
        componentName: 'AQRCode',
        props: {
          value: '',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
