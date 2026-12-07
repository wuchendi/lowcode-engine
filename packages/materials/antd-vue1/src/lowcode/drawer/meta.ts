import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (drawer); see https://1x.antdv.com/components/drawer-cn/
const meta = {
  componentName: 'ADrawer',
  title: {
    type: 'i18n',
    'zh-CN': '抽屉',
    'en-US': 'Drawer',
  },
  description: {
    type: 'i18n',
    'zh-CN': '屏幕边缘滑出的浮层面板。',
    'en-US': 'A panel which slides in from the edge of the screen.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '反馈',
    'en-US': 'Feedback',
  },
  docUrl: 'https://1x.antdv.com/components/drawer-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'closable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示右上角的关闭按钮',
            'en-US': 'Whether a close',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示右上角的关闭按钮',
            'en-US':
              'Whether a close (x) button is visible on top right of the Drawer dialog or not.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
            'zh-CN': '关闭时销毁 Drawer 里的子元素',
            'en-US':
              'Whether to unmount child components on closing drawer or not.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'getContainer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'getContainer',
            'en-US': 'getContainer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定 Drawer 挂载的 HTML 节点',
            'en-US': 'Return the mounted node for Drawer.',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'maskClosable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '点击蒙层是否允许关闭',
            'en-US': 'Clicking on the mask',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '点击蒙层是否允许关闭',
            'en-US':
              'Clicking on the mask (area outside the Drawer) to close the Drawer or not.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'mask',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示遮罩',
            'en-US': 'mask',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示遮罩',
            'en-US': 'Whether to show mask or not.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'maskStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '遮罩样式',
            'en-US': 'maskStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '遮罩样式',
            'en-US': "Style for Drawer's mask element.",
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标题',
            'en-US': 'The title for Drawer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题',
            'en-US': 'The title for Drawer.',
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
            'zh-CN': 'Drawer 是否可见',
            'en-US': 'visible',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Drawer 是否可见',
            'en-US': 'Whether the Drawer dialog is visible or not.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'wrapClassName',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '对话框外层容器的类名',
            'en-US': 'wrapClassName',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '对话框外层容器的类名',
            'en-US': 'The class name of the container of the Drawer dialog.',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'wrapStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'wrapStyle',
            'en-US': 'wrapStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '可用于设置 Drawer 最外层容器的样式，和 drawerStyle 的区别是作用节点包括 mask',
            'en-US':
              'Style of wrapper element which contains mask compare to drawerStyle',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'drawerStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'drawerStyle',
            'en-US': 'drawerStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '用于设置 Drawer 弹出层的样式',
            'en-US': 'Style of the popup layer element',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'headerStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'headerStyle',
            'en-US': 'headerStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '用于设置 Drawer 头部的样式',
            'en-US': 'Style of the drawer header part',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'bodyStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'bodyStyle',
            'en-US': 'bodyStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可用于设置 Drawer 内容部分的样式',
            'en-US': 'Style of the drawer content part',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'width',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '宽度',
            'en-US': 'width',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '宽度',
            'en-US': 'Width of the Drawer dialog.',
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
        defaultValue: '256',
      },
      {
        name: 'height',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '高度',
            'en-US': 'height',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '高度, 在 placement 为 top 或 bottom 时使用',
            'en-US': 'placement is top or bottom, height of the Drawer dialog.',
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
        defaultValue: '256',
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
            'zh-CN': '设置 Drawer 的 z-index',
            'en-US': 'The z-index of the Drawer.',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 1000,
      },
      {
        name: 'placement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '抽屉的方向',
            'en-US': 'placement',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '抽屉的方向',
            'en-US': 'The placement of the Drawer.',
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
                title: 'right',
                value: 'right',
              },
              {
                title: 'bottom',
                value: 'bottom',
              },
              {
                title: 'left',
                value: 'left',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'right',
      },
      {
        name: 'handle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'handle',
            'en-US': 'After setting',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '设置后抽屉直接挂载到 DOM 上，你可以通过该 handle 控制抽屉打开关闭',
            'en-US':
              'After setting, the drawer is directly mounted on the DOM, and you can control the drawer to open or close through this handle.',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
        supportVariable: true,
      },
      {
        name: 'afterVisibleChange',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '切换抽屉时动画结束后的回调',
            'en-US': 'afterVisibleChange',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '切换抽屉时动画结束后的回调',
            'en-US':
              'Callback after the animation ends when switching drawers.',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'keyboard',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否支持键盘 esc 关闭',
            'en-US': 'keyboard',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否支持键盘 esc 关闭',
            'en-US': 'Whether support press esc to close',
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
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': '点击遮罩层或右上角叉或取消按钮的回调',
            'en-US':
              'Specify a callback that will be called when a user clicks mask, close button or Cancel button.',
          },
          template:
            "onClose(...args, extParams) {\n  // Specify a callback that will be called when a user clicks mask, close button or Cancel button.\n  console.log('onClose', ...args)\n}",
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
        componentName: 'ADrawer',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
