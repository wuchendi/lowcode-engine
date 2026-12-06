import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (drawer); see https://element-plus.org/zh-CN/component/drawer.html
const meta = {
  componentName: 'ElDrawer',
  title: {
    type: 'i18n',
    'zh-CN': '抽屉',
    'en-US': 'Drawer',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '有些时候, Dialog 组件并不满足我们的需求, 比如你的表单很长, 亦或是你需要临时展示一些文档, Drawer 拥有和 Dialog 几乎相同的 API, 在 UI 上带来不一样的体验.',
    'en-US':
      "Sometimes, Dialog does not always satisfy our requirements, let's say you have a massive form, or you need space to display something like terms & conditions, Drawer has almost identical API with Dialog, but it introduces different user experience.",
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
  docUrl: 'https://element-plus.org/zh-CN/component/drawer.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示 Drawer',
            'en-US': 'Should Drawer be displayed',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示 Drawer',
            'en-US': 'Should Drawer be displayed',
          },
        },
        setter: 'BoolSetter',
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
              'Drawer 自身是否插入至 body 元素上。嵌套的 Drawer 必须指定该属性并赋值为 true',
            'en-US':
              'Controls should Drawer be inserted to DocumentBody Element, nested Drawer must assign this param to **true**',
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
            'zh-CN': '挂载到哪个 DOM 元素将覆盖 append-to-body',
            'en-US':
              'which element the Drawer appends to. Will override append-to-body',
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
            'zh-CN': '是否在 Drawer 出现时将 body 滚动锁定',
            'en-US':
              'whether scroll of body is disabled while Drawer is displayed',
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
            'en-US': 'If set',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '关闭前的回调，会暂停 Drawer 的关闭',
            'en-US': 'If set, closing procedure will be halted',
          },
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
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
            'zh-CN': '是否可以通过点击 modal 关闭 Drawer',
            'en-US': 'whether the Drawer can be closed by clicking the mask',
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
            'zh-CN': '是否可以通过按下 ESC 关闭 Drawer',
            'en-US': 'Indicates whether Drawer can be closed by pressing ESC',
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
            'zh-CN': 'Drawer 打开的延时时间',
            'en-US': 'Time',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Drawer 打开的延时时间，单位毫秒',
            'en-US': 'Time(milliseconds) before open',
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
            'zh-CN': 'Drawer 关闭的延时时间',
            'en-US': 'Time',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Drawer 关闭的延时时间，单位毫秒',
            'en-US': 'Time(milliseconds) before close',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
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
            'zh-CN': '控制是否在关闭 Drawer 之后将子元素全部销毁',
            'en-US':
              'Indicates whether children should be destroyed after Drawer closed',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'modal',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否需要遮罩层',
            'en-US': 'Should show shadowing layer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否需要遮罩层',
            'en-US': 'Should show shadowing layer',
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
            'zh-CN': '是否允许穿透遮罩层',
            'en-US': 'modalPenetrable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否允许穿透遮罩层。 modal 属性必须为 false。',
            'en-US':
              'whether the mask is penetrable. The modal attribute must be false.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'direction',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Drawer 打开的方向',
            'en-US': "Drawer's opening direction",
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Drawer 打开的方向',
            'en-US': "Drawer's opening direction",
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'rtl',
                value: 'rtl',
              },
              {
                title: 'ltr',
                value: 'ltr',
              },
              {
                title: 'ttb',
                value: 'ttb',
              },
              {
                title: 'btt',
                value: 'btt',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'rtl',
      },
      {
        name: 'resizable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'resizable',
            'en-US': 'resizable',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'whether to enable resizing for Drawer. The object form 2.14.8 allows more fine-grained control',
            'en-US':
              'whether to enable resizing for Drawer. The object form ^(2.14.8) allows more fine-grained control',
          },
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
        defaultValue: false,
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
            'en-US': 'Should show close button at the top right of Drawer',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Drawer 窗体的大小',
            'en-US': "Drawer's size",
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'Drawer 窗体的大小, 当使用 number 类型时, 以像素为单位, 当使用 string 类型时, 请传入 &#39;x%&#39;, 否则便会以 number 类型解释',
            'en-US':
              "Drawer's size, if Drawer is horizontal mode, it effects the width property, otherwise it effects the height property, when size is number type, it describes the size by unit of pixels; when size is string type, it should be used with x% notation, other wise it will be interpreted to pixel unit",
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
        defaultValue: '30%',
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Drawer 的标题',
            'en-US': "Drawer's title",
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Drawer 的标题，也可通过具名 slot （见下表）传入',
            'en-US':
              "Drawer's title, can also be set by named slot, detailed descriptions can be found in the slot form",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'withHeader',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'withHeader',
            'en-US': 'withHeader',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '控制是否显示 header 栏, 默认为 true, 当此项为 false 时, title attribute 和 title slot 均不生效',
            'en-US':
              "Flag that controls the header section's existence, default to true, when withHeader set to false, both title attribute and title slot won't work",
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'modalClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '遮罩层的自定义类名',
            'en-US': 'modalClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '遮罩层的自定义类名',
            'en-US': 'Extra class names for shadowing layer',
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
            'zh-CN': 'header 部分的自定义 class 名',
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
            'zh-CN': 'body 部分的自定义 class 名',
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
            'zh-CN': 'footer 部分的自定义 class 名',
            'en-US': 'custom class names for footer wrapper',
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
            'en-US': 'Z-index',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置 z-index',
            'en-US': 'set z-index',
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
            'zh-CN': 'header 的 aria-level 属性',
            'en-US': "header's aria-level attribute",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: '2',
      },
      {
        name: 'header',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Drawer 标题的内容',
            'en-US': 'Drawer header section',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Drawer 标题的内容；会替换标题部分，但不会移除关闭按钮。',
            'en-US':
              'Drawer header section; Replacing this removes the title, but does not remove the close button.',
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
            'zh-CN': 'Drawer 页脚部分',
            'en-US': 'Drawer footer Section',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Drawer 页脚部分',
            'en-US': 'Drawer footer Section',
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
            'zh-CN': 'Drawer 打开的回调',
            'en-US': 'Triggered before Drawer opening animation begins',
          },
          template:
            "onOpen(...args, extParams) {\n  // Triggered before Drawer opening animation begins\n  console.log('onOpen', ...args)\n}",
        },
        {
          name: 'onOpened',
          description: {
            type: 'i18n',
            'zh-CN': 'Drawer 打开动画结束时的回调',
            'en-US': 'Triggered after Drawer opening animation ended',
          },
          template:
            "onOpened(...args, extParams) {\n  // Triggered after Drawer opening animation ended\n  console.log('onOpened', ...args)\n}",
        },
        {
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': 'Drawer 关闭的回调',
            'en-US': 'Triggered before Drawer closing animation begins',
          },
          template:
            "onClose(...args, extParams) {\n  // Triggered before Drawer closing animation begins\n  console.log('onClose', ...args)\n}",
        },
        {
          name: 'onClosed',
          description: {
            type: 'i18n',
            'zh-CN': 'Drawer 关闭动画结束时的回调',
            'en-US': 'Triggered after Drawer closing animation ended',
          },
          template:
            "onClosed(...args, extParams) {\n  // Triggered after Drawer closing animation ended\n  console.log('onClosed', ...args)\n}",
        },
        {
          name: 'onOpenAutoFocus',
          description: {
            type: 'i18n',
            'zh-CN': '输入焦点聚焦在 Drawer 内容时的回调',
            'en-US': 'triggers after Drawer opens and content focused',
          },
          template:
            "onOpenAutoFocus(...args, extParams) {\n  // triggers after Drawer opens and content focused\n  console.log('onOpenAutoFocus', ...args)\n}",
        },
        {
          name: 'onCloseAutoFocus',
          description: {
            type: 'i18n',
            'zh-CN': '输入焦点从 Drawer 内容失焦时的回调',
            'en-US': 'triggers after Drawer closed and content focused',
          },
          template:
            "onCloseAutoFocus(...args, extParams) {\n  // triggers after Drawer closed and content focused\n  console.log('onCloseAutoFocus', ...args)\n}",
        },
        {
          name: 'onResizeStart',
          description: {
            type: 'i18n',
            'zh-CN': '当开始调整大小时触发（当启用 resizable 时）',
            'en-US':
              'Triggered when resizing starts (when resizable is enabled)',
          },
          template:
            "onResizeStart(...args, extParams) {\n  // Triggered when resizing starts (when resizable is enabled)\n  console.log('onResizeStart', ...args)\n}",
        },
        {
          name: 'onResize',
          description: {
            type: 'i18n',
            'zh-CN': '调整大小时触发（启用 resizable 时）',
            'en-US': 'Triggered while resizing (when resizable is enabled)',
          },
          template:
            "onResize(...args, extParams) {\n  // Triggered while resizing (when resizable is enabled)\n  console.log('onResize', ...args)\n}",
        },
        {
          name: 'onResizeEnd',
          description: {
            type: 'i18n',
            'zh-CN': '当调整大小结束时触发（当启用 resizable 时）',
            'en-US': 'Triggered when resizing ends (when resizable is enabled)',
          },
          template:
            "onResizeEnd(...args, extParams) {\n  // Triggered when resizing ends (when resizable is enabled)\n  console.log('onResizeEnd', ...args)\n}",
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
        'zh-CN': '抽屉',
        'en-US': 'Drawer',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'ElDrawer',
        props: {},
        children: '抽屉',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
