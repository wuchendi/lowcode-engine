import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (toast); see https://vant-ui.github.io/vant/#/zh-CN/toast
const meta = {
  componentName: 'VanToast',
  title: {
    type: 'i18n',
    'zh-CN': '轻提示',
    'en-US': 'Toast',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '在页面中间弹出黑色半透明提示，用于消息通知、加载提示、操作结果提示等场景。',
    'en-US':
      'Black semi-transparent pop-up hint in the middle of the page, used for message notification, loading hint, operation result hint and other scenarios.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '基础组件',
    'en-US': 'Basic Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/toast',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '提示类型',
            'en-US': 'type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '提示类型，可选值为 loading success fail html',
            'en-US': 'Can be set to loading success fail html',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'loading',
                value: 'loading',
              },
              {
                title: 'success',
                value: 'success',
              },
              {
                title: 'fail',
                value: 'fail',
              },
              {
                title: 'html',
                value: 'html',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'text',
      },
      {
        name: 'position',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '位置',
            'en-US': 'position',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '位置，可选值为 top bottom',
            'en-US': 'Can be set to top middle bottom',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'top',
                value: 'top',
              },
              {
                title: 'bottom',
                value: 'bottom',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'middle',
      },
      {
        name: 'message',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文本内容',
            'en-US': 'Message',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文本内容，支持通过\\n换行',
            'en-US': 'Message',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'wordBreak',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文本内容的换行方式',
            'en-US': 'wordBreak',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文本内容的换行方式，可选值为 normal break-all break-word',
            'en-US': 'Can be set to normal break-all break-word',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'normal',
                value: 'normal',
              },
              {
                title: 'break-all',
                value: 'break-all',
              },
              {
                title: 'break-word',
                value: 'break-word',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'break-all',
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义图标',
            'en-US': 'Custom icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '自定义图标，支持传入图标名称或图片链接，等同于 Icon 组件的 name 属性',
            'en-US': 'Custom icon',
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
      },
      {
        name: 'iconSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标大小',
            'en-US': 'Custom icon size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标大小，如 20px 2em，默认单位为 px',
            'en-US': 'Custom icon size',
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
        defaultValue: '36px',
      },
      {
        name: 'iconPrefix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标类名前缀',
            'en-US': 'Icon className prefix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标类名前缀，等同于 Icon 组件的 class-prefix 属性',
            'en-US': 'Icon className prefix',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'van-icon',
      },
      {
        name: 'overlay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示背景遮罩层',
            'en-US': 'Whether to show overlay',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示背景遮罩层',
            'en-US': 'Whether to show overlay',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'forbidClick',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁止背景点击',
            'en-US': 'forbidClick',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁止背景点击',
            'en-US': 'Whether to forbid click background',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'closeOnClick',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在点击后关闭',
            'en-US': 'closeOnClick',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在点击后关闭',
            'en-US': 'Whether to close after clicked',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'closeOnClickOverlay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在点击遮罩层后关闭',
            'en-US': 'closeOnClickOverlay',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在点击遮罩层后关闭',
            'en-US': 'Whether to close when overlay is clicked',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'loadingType',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '加载图标类型',
            'en-US': 'Loading icon type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '加载图标类型, 可选值为 spinner',
            'en-US': 'Loading icon type, can be set to spinner',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'circular',
      },
      {
        name: 'duration',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '展示时长',
            'en-US': 'Toast duration',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '展示时长(ms)，值为 0 时，toast 不会消失',
            'en-US': "Toast duration(ms), won't disappear if value is 0",
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 2000,
      },
      {
        name: 'className',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义类名',
            'en-US': 'Custom className',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义类名',
            'en-US': 'Custom className',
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
        name: 'overlayClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义遮罩层类名',
            'en-US': 'Custom overlay class',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义遮罩层类名',
            'en-US': 'Custom overlay class',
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
        name: 'transition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '动画类名',
            'en-US': 'Transition',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '动画类名，等价于 transition 的name属性',
            'en-US': 'Transition, equivalent to name prop of transition',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'van-fade',
      },
      {
        name: 'teleport',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定挂载的节点',
            'en-US': 'teleport',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定挂载的节点，等同于 Teleport 组件的 to 属性',
            'en-US': 'Specifies a target element where Toast will be mounted',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'body',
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
            'zh-CN': '将组件的 z-index 层级设置为一个固定值',
            'en-US': 'Set the z-index to a fixed value',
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
      events: [
        {
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': '关闭时的回调函数',
            'en-US': 'Callback function after close',
          },
          template:
            "onClose(extParams) {\n  // Callback function after close\n  console.log('onClose', extParams)\n}",
        },
        {
          name: 'onOpened',
          description: {
            type: 'i18n',
            'zh-CN': '完全展示后的回调函数',
            'en-US': 'Callback function after opened',
          },
          template:
            "onOpened(extParams) {\n  // Callback function after opened\n  console.log('onOpened', extParams)\n}",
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
        'zh-CN': '轻提示',
        'en-US': 'Toast',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'VanToast',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
