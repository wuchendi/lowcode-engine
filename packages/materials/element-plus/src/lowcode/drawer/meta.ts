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
            'zh-CN': 'v-model',
            'en-US': 'Should Drawer be displayed',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Should Drawer be displayed',
            'en-US': 'Should Drawer be displayed',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
              'Controls should Drawer be inserted to DocumentBody Element, nested Drawer must assign this param to **true**',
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
            'zh-CN':
              'which element the Drawer appends to. Will override append-to-body',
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
            'zh-CN':
              'whether scroll of body is disabled while Drawer is displayed',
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
            'zh-CN': 'beforeClose',
            'en-US': 'If set',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'If set, closing procedure will be halted',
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
            'zh-CN': 'whether the Drawer can be closed by clicking the mask',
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
            'zh-CN': 'Indicates whether Drawer can be closed by pressing ESC',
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
            'zh-CN': 'openDelay',
            'en-US': 'Time',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Time(milliseconds) before open',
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
            'zh-CN': 'closeDelay',
            'en-US': 'Time',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Time(milliseconds) before close',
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
            'zh-CN':
              'Indicates whether children should be destroyed after Drawer closed',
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
            'zh-CN': 'modal',
            'en-US': 'Should show shadowing layer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Should show shadowing layer',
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
        name: 'direction',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'direction',
            'en-US': "Drawer's opening direction",
          },
          tip: {
            type: 'i18n',
            'zh-CN': "Drawer's opening direction",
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
              'whether to enable resizing for Drawer. The object form ^(2.14.8) allows more fine-grained control',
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
            'zh-CN': 'showClose',
            'en-US': 'showClose',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Should show close button at the top right of Drawer',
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
            'zh-CN': 'size',
            'en-US': "Drawer's size",
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              "Drawer's size, if Drawer is horizontal mode, it effects the width property, otherwise it effects the height property, when size is number type, it describes the size by unit of pixels; when size is string type, it should be used with x% notation, other wise it will be interpreted to pixel unit",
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
            'zh-CN': 'title',
            'en-US': "Drawer's title",
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              "Drawer's title, can also be set by named slot, detailed descriptions can be found in the slot form",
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
              "Flag that controls the header section's existence, default to true, when withHeader set to false, both title attribute and title slot won't work",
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
            'zh-CN': 'modalClass',
            'en-US': 'modalClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Extra class names for shadowing layer',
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
        name: 'zIndex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'zIndex',
            'en-US': 'Z-index',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'set z-index',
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
            'zh-CN': "header's aria-level attribute",
            'en-US': "header's aria-level attribute",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: '2',
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [],
      loop: true,
      condition: true,
    },
    component: {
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
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
