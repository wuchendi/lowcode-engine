import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (dialog); see https://element-plus.org/zh-CN/component/dialog.html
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
    'zh-CN': '反馈组件',
    'en-US': 'Feedback',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/dialog.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示 Dialog',
            'en-US': 'Visibility of Dialog',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示 Dialog',
            'en-US': 'visibility of Dialog',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'title',
            'en-US': 'Title of Dialog',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'Dialog 对话框 Dialog 的标题， 也可通过具名 slot （见下表）传入',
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
            'zh-CN': '对话框的宽度',
            'en-US': 'Width of Dialog',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '对话框的宽度，默认值为 50%',
            'en-US': 'width of Dialog, default is 50%',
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
            'zh-CN': 'dialog CSS 中的 margin-top 值，默认为 15vh',
            'en-US': 'value for margin-top of Dialog CSS, default is 15vh',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
        name: 'modalPenetrable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'modalPenetrable',
            'en-US': 'modalPenetrable',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'whether the mask is penetrable. The modal attribute must be false.',
            'en-US':
              'whether the mask is penetrable. The modal attribute must be false.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'modalClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '遮罩的自定义类名',
            'en-US': 'modalClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '遮罩的自定义类名',
            'en-US': 'custom class names for mask',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'headerClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'headerClass',
            'en-US': 'headerClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'custom class names for header wrapper',
            'en-US': 'custom class names for header wrapper',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'bodyClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'bodyClass',
            'en-US': 'bodyClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'custom class names for body wrapper',
            'en-US': 'custom class names for body wrapper',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'footerClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'footerClass',
            'en-US': 'footerClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'custom class names for footer wrapper',
            'en-US': 'custom class names for footer wrapper',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
        name: 'appendTo',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'appendTo',
            'en-US': 'appendTo',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'which element the Dialog appends to. Will override append-to-body',
            'en-US':
              'which element the Dialog appends to. Will override append-to-body',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'body',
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
        name: 'openDelay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'dialog 打开的延时时间',
            'en-US': 'The Time',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'dialog 打开的延时时间，单位毫秒',
            'en-US': 'the Time(milliseconds) before open',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'closeDelay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'dialog 关闭的延时时间',
            'en-US': 'The Time',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'dialog 关闭的延时时间，单位毫秒',
            'en-US': 'the Time(milliseconds) before close',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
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
            'zh-CN':
              '关闭前的回调，会暂停 Dialog 的关闭. 回调函数内执行 done 参数方法的时候才是真正关闭对话框的时候.',
            'en-US':
              'callback before Dialog closes, and it will prevent Dialog from closing, use done to close the dialog',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'draggable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'draggable',
            'en-US': 'draggable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '为 Dialog 启用可拖拽功能',
            'en-US': 'enable dragging feature for Dialog',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'overflow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'overflow',
            'en-US': 'overflow',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'draggable Dialog can overflow the viewport',
            'en-US': 'draggable Dialog can overflow the viewport',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'center',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'center',
            'en-US': 'center',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否让 Dialog 的 header 和 footer 部分居中排列',
            'en-US': 'whether to align the header and footer in center',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'alignCenter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'alignCenter',
            'en-US': 'alignCenter',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'whether to align the dialog both horizontally and vertically',
            'en-US':
              'whether to align the dialog both horizontally and vertically',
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
            'zh-CN': '当关闭 Dialog 时',
            'en-US': 'destroyOnClose',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当关闭 Dialog 时，销毁其中的元素',
            'en-US': 'destroy elements in Dialog when closed',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'closeIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义关闭图标',
            'en-US': 'Custom close icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义关闭图标，默认 Close',
            'en-US': 'custom close icon, default is Close',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
            'zh-CN': '和原生的 CSS 的 z-index 相同，改变 z 轴的顺序',
            'en-US': 'same as z-index in native CSS, z-order of dialog',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'headerAriaLevel',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'headerAriaLevel',
            'en-US': "Header's aria-level attribute",
          },
          tip: {
            type: 'i18n',
            'zh-CN': "header's aria-level attribute",
            'en-US': "header's aria-level attribute",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: '2',
      },
      {
        name: 'transition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'transition',
            'en-US': 'transition',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'custom transition configuration for dialog animation. Can be a string (transition name) or an object with Vue transition props',
            'en-US':
              'custom transition configuration for dialog animation. Can be a string (transition name) or an object with Vue transition props',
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
        defaultValue: 'dialog-fade',
      },
      {
        name: 'header',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '对话框标题的内容',
            'en-US': 'header',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '对话框标题的内容；会替换标题部分，但不会移除关闭按钮。',
            'en-US':
              'content of the Dialog header; Replacing this removes the title, but does not remove the close button.',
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
            'zh-CN': 'triggers when the Dialog opens',
            'en-US': 'triggers when the Dialog opens',
          },
          template:
            "onOpen(...args, extParams) {\n  // triggers when the Dialog opens\n  console.log('onOpen', ...args)\n}",
        },
        {
          name: 'onOpened',
          description: {
            type: 'i18n',
            'zh-CN': 'triggers when the Dialog opening animation ends',
            'en-US': 'triggers when the Dialog opening animation ends',
          },
          template:
            "onOpened(...args, extParams) {\n  // triggers when the Dialog opening animation ends\n  console.log('onOpened', ...args)\n}",
        },
        {
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': 'triggers when the Dialog closes',
            'en-US': 'triggers when the Dialog closes',
          },
          template:
            "onClose(...args, extParams) {\n  // triggers when the Dialog closes\n  console.log('onClose', ...args)\n}",
        },
        {
          name: 'onClosed',
          description: {
            type: 'i18n',
            'zh-CN': 'triggers when the Dialog closing animation ends',
            'en-US': 'triggers when the Dialog closing animation ends',
          },
          template:
            "onClosed(...args, extParams) {\n  // triggers when the Dialog closing animation ends\n  console.log('onClosed', ...args)\n}",
        },
        {
          name: 'onOpenAutoFocus',
          description: {
            type: 'i18n',
            'zh-CN': 'triggers after Dialog opens and content focused',
            'en-US': 'triggers after Dialog opens and content focused',
          },
          template:
            "onOpenAutoFocus(...args, extParams) {\n  // triggers after Dialog opens and content focused\n  console.log('onOpenAutoFocus', ...args)\n}",
        },
        {
          name: 'onCloseAutoFocus',
          description: {
            type: 'i18n',
            'zh-CN': 'triggers after Dialog closed and content focused',
            'en-US': 'triggers after Dialog closed and content focused',
          },
          template:
            "onCloseAutoFocus(...args, extParams) {\n  // triggers after Dialog closed and content focused\n  console.log('onCloseAutoFocus', ...args)\n}",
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
