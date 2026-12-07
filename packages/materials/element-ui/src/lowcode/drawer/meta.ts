import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (drawer); see https://element.eleme.cn/#/zh-CN/component/drawer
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
    'zh-CN': '其他',
    'en-US': 'Others',
  },
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/drawer',
  devMode: 'proCode',
  configure: {
    props: [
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
        setter: 'FunctionSetter',
        supportVariable: true,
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
        name: 'customClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Drawer 的自定义类名',
            'en-US': 'customClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Drawer 的自定义类名',
            'en-US': 'Extra class names for Drawer',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
              '遮罩层是否插入至 body 元素上，若为 false，则遮罩层会插入至 Drawer 的父元素上',
            'en-US':
              'Indicates should shadowing layer be insert into DocumentBody element',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
              "Drawer 窗体的大小, 当使用 number 类型时, 以像素为单位, 当使用 string 类型时, 请传入 'x%', 否则便会以 number 类型解释",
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
        name: 'visible',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示 Drawer',
            'en-US': 'Should Drawer be displayed',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示 Drawer，支持 .sync 修饰符',
            'en-US':
              'Should Drawer be displayed, also support the .sync notation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'wrapperClosable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'wrapperClosable',
            'en-US': 'wrapperClosable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '点击遮罩层是否可以关闭 Drawer',
            'en-US':
              'Indicates whether user can close Drawer by clicking the shadowing layer.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
              "Flag that controls the header section's existance, default to true, when withHeader set to false, both title attribute and title slot won't work",
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
            "onOpen(extParams) {\n  // Triggered before Drawer opening animation begins\n  console.log('onOpen', extParams)\n}",
        },
        {
          name: 'onOpened',
          description: {
            type: 'i18n',
            'zh-CN': 'Drawer 打开动画结束时的回调',
            'en-US': 'Triggered after Drawer opening animation ended',
          },
          template:
            "onOpened(extParams) {\n  // Triggered after Drawer opening animation ended\n  console.log('onOpened', extParams)\n}",
        },
        {
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': 'Drawer 关闭的回调',
            'en-US': 'Triggered before Drawer closing animation begins',
          },
          template:
            "onClose(extParams) {\n  // Triggered before Drawer closing animation begins\n  console.log('onClose', extParams)\n}",
        },
        {
          name: 'onClosed',
          description: {
            type: 'i18n',
            'zh-CN': 'Drawer 关闭动画结束时的回调',
            'en-US': 'Triggered after Drawer closing animation ended',
          },
          template:
            "onClosed(extParams) {\n  // Triggered after Drawer closing animation ended\n  console.log('onClosed', extParams)\n}",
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
