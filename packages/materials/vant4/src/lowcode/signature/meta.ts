import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (signature); see https://vant-ui.github.io/vant/#/zh-CN/signature
const meta = {
  componentName: 'VanSignature',
  title: {
    type: 'i18n',
    'zh-CN': '签名',
    'en-US': 'Signature',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '用于签名场景的组件，基于 Canvas 实现。请升级 vant 到 >= 4.3.0 版本来使用该组件。',
    'en-US':
      'Component for signature scene, based on Canvas. Please upgrade vant to >= v4.3.0 before using this component.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '表单组件',
    'en-US': 'Form Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/signature',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '导出图片类型',
            'en-US': 'Export image type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '导出图片类型',
            'en-US': 'Export image type',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'png',
      },
      {
        name: 'penColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '笔触颜色',
            'en-US': 'penColor',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '笔触颜色，默认黑色',
            'en-US': 'Color of the brush stroke, default is black',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#000',
      },
      {
        name: 'lineWidth',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '线条宽度',
            'en-US': 'Width of the line',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '线条宽度',
            'en-US': 'Width of the line',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 3,
      },
      {
        name: 'historySize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '撤销历史记录最大数量',
            'en-US': 'Maximum undo history size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '撤销历史记录最大数量',
            'en-US': 'Maximum undo history size',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 20,
      },
      {
        name: 'backgroundColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '背景颜色',
            'en-US': 'Background color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '背景颜色',
            'en-US': 'Background color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
      },
      {
        name: 'tips',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tips',
            'en-US': 'tips',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当不支持 Canvas 的时候出现的提示文案',
            'en-US': 'Text that appears when Canvas is not supported',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'clearButtonText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '清除按钮文案',
            'en-US': 'Clear button text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '清除按钮文案',
            'en-US': 'Clear button text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'undoButtonText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '撤销按钮文案',
            'en-US': 'Undo button text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '撤销按钮文案',
            'en-US': 'Undo button text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'confirmButtonText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '确认按钮文案',
            'en-US': 'Confirm button text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '确认按钮文案',
            'en-US': 'Confirm button text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onStart',
          description: {
            type: 'i18n',
            'zh-CN': '开始签名时触发',
            'en-US': 'Emitted when signing starts',
          },
          template:
            "onStart(extParams) {\n  // Emitted when signing starts\n  console.log('onStart', extParams)\n}",
        },
        {
          name: 'onEnd',
          description: {
            type: 'i18n',
            'zh-CN': '结束签名时触发',
            'en-US': 'Emitted when signing ends',
          },
          template:
            "onEnd(extParams) {\n  // Emitted when signing ends\n  console.log('onEnd', extParams)\n}",
        },
        {
          name: 'onSigning',
          description: {
            type: 'i18n',
            'zh-CN': '签名过程中触发',
            'en-US': 'Emitted when signing',
          },
          template:
            "onSigning(extParams) {\n  // Emitted when signing\n  console.log('onSigning', extParams)\n}",
        },
        {
          name: 'onSubmit',
          description: {
            type: 'i18n',
            'zh-CN': '点击确定按钮时触发',
            'en-US': 'Emitted when clicking the confirm button',
          },
          template:
            "onSubmit(extParams) {\n  // Emitted when clicking the confirm button\n  console.log('onSubmit', extParams)\n}",
        },
        {
          name: 'onClear',
          description: {
            type: 'i18n',
            'zh-CN': '点击取消按钮时触发',
            'en-US': 'Emitted when clicking the cancel button',
          },
          template:
            "onClear(extParams) {\n  // Emitted when clicking the cancel button\n  console.log('onClear', extParams)\n}",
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
        'zh-CN': '签名',
        'en-US': 'Signature',
      },
      screenshot: './screenshots/signature.webp',
      schema: {
        componentName: 'VanSignature',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
