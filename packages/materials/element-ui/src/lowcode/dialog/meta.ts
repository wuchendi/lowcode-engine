import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (dialog); see https://element.eleme.cn/#/zh-CN/component/dialog
const meta = {
  componentName: 'ElDialog',
  title: {
    type: 'i18n',
    'zh-CN': '对话框',
    'en-US': 'Dialog',
  },
  description: {
    type: 'i18n',
    'zh-CN': '在保留当前页面状态的情况下，告知用户并承载相关操作。',
    'en-US': 'Informs users while preserving the current page state.',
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/dialog',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'visible',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示 Dialog',
            'en-US': 'Visibility of Dialog',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示 Dialog，支持 .sync 修饰符',
            'en-US': 'visibility of Dialog, supports the .sync modifier',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Dialog 的标题',
            'en-US': 'Title of Dialog',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Dialog 的标题，也可通过具名 slot （见下表）传入',
            'en-US':
              'title of Dialog. Can also be passed with a named slot (see the following table)',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'width',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Dialog 的宽度',
            'en-US': 'Width of Dialog',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Dialog 的宽度',
            'en-US': 'width of Dialog',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: '50%',
      },
      {
        name: 'fullscreen',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为全屏 Dialog',
            'en-US': 'fullscreen',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为全屏 Dialog',
            'en-US': 'whether the Dialog takes up full screen',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'top',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'top',
            'en-US': 'top',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Dialog CSS 中的 margin-top 值',
            'en-US': 'value for margin-top of Dialog CSS',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: '15vh',
      },
      {
        name: 'modal',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否需要遮罩层',
            'en-US': 'modal',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否需要遮罩层',
            'en-US': 'whether a mask is displayed',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'modalAppendToBody',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'modalAppendToBody',
            'en-US': 'modalAppendToBody',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '遮罩层是否插入至 body 元素上，若为 false，则遮罩层会插入至 Dialog 的父元素上',
            'en-US':
              "whether to append modal to body element. If false, the modal will be appended to Dialog's parent element",
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'appendToBody',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'appendToBody',
            'en-US': 'appendToBody',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'Dialog 自身是否插入至 body 元素上。嵌套的 Dialog 必须指定该属性并赋值为 true',
            'en-US':
              'whether to append Dialog itself to body. A nested Dialog should have this attribute set to true',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'lockScroll',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'lockScroll',
            'en-US': 'lockScroll',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在 Dialog 出现时将 body 滚动锁定',
            'en-US':
              'whether scroll of body is disabled while Dialog is displayed',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'customClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Dialog 的自定义类名',
            'en-US': 'customClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Dialog 的自定义类名',
            'en-US': 'custom class names for Dialog',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'closeOnClickModal',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'closeOnClickModal',
            'en-US': 'closeOnClickModal',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否可以通过点击 modal 关闭 Dialog',
            'en-US': 'whether the Dialog can be closed by clicking the mask',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'closeOnPressEscape',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'closeOnPressEscape',
            'en-US': 'closeOnPressEscape',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否可以通过按下 ESC 关闭 Dialog',
            'en-US': 'whether the Dialog can be closed by pressing ESC',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'showClose',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示关闭按钮',
            'en-US': 'showClose',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示关闭按钮',
            'en-US': 'whether to show a close button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'beforeClose',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '关闭前的回调',
            'en-US': 'Callback before Dialog closes',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '关闭前的回调，会暂停 Dialog 的关闭',
            'en-US':
              'callback before Dialog closes, and it will prevent Dialog from closing',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'center',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否对头部和底部采用居中布局',
            'en-US': 'center',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否对头部和底部采用居中布局',
            'en-US': 'whether to align the header and footer in center',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'destroyOnClose',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'destroyOnClose',
            'en-US': 'destroyOnClose',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '关闭时销毁 Dialog 中的元素',
            'en-US': 'Destroy elements in Dialog when closed',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'footer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'footer',
            'en-US': 'footer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Dialog 按钮操作区的内容',
            'en-US': 'content of the Dialog footer',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onOpen',
          description: {
            type: 'i18n',
            'zh-CN': 'Dialog 打开的回调',
            'en-US': 'triggers when the Dialog opens',
          },
          template:
            "onOpen(extParams) {\n  // triggers when the Dialog opens\n  console.log('onOpen', extParams)\n}",
        },
        {
          name: 'onOpened',
          description: {
            type: 'i18n',
            'zh-CN': 'Dialog 打开动画结束时的回调',
            'en-US': 'triggers when the Dialog opening animation ends',
          },
          template:
            "onOpened(extParams) {\n  // triggers when the Dialog opening animation ends\n  console.log('onOpened', extParams)\n}",
        },
        {
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': 'Dialog 关闭的回调',
            'en-US': 'triggers when the Dialog closes',
          },
          template:
            "onClose(extParams) {\n  // triggers when the Dialog closes\n  console.log('onClose', extParams)\n}",
        },
        {
          name: 'onClosed',
          description: {
            type: 'i18n',
            'zh-CN': 'Dialog 关闭动画结束时的回调',
            'en-US': 'triggers when the Dialog closing animation ends',
          },
          template:
            "onClosed(extParams) {\n  // triggers when the Dialog closing animation ends\n  console.log('onClosed', extParams)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
      isModal: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '对话框',
        'en-US': 'Dialog',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'ElDialog',
        props: {},
        children: '对话框',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
