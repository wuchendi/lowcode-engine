import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (drawer); see https://ant.design/components/drawer-cn
const meta = {
  componentName: 'Drawer',
  title: {
    type: 'i18n',
    'zh-CN': '抽屉',
    'en-US': 'Drawer',
  },
  description: {
    type: 'i18n',
    'zh-CN': '屏幕边缘滑出的浮层面板。',
    'en-US': 'A panel that slides out from the edge of the screen.',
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
  docUrl: 'https://ant.design/components/drawer-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'afterOpenChange',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '切换抽屉时动画结束后的回调',
            'en-US': 'afterOpenChange',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '切换抽屉时动画结束后的回调',
            'en-US': 'Callback after the animation ends when switching drawers',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'closable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示关闭按钮',
            'en-US': 'closable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示关闭按钮。可通过 placement 配置其位置',
            'en-US':
              'Whether to show a close button. The position can be configured with placement',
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
        defaultValue: true,
      },
      {
        name: 'destroyOnHidden',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'destroyOnHidden',
            'en-US': 'destroyOnHidden',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '关闭时销毁 Drawer 里的子元素',
            'en-US':
              'Whether to unmount child components on closing drawer or not',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'extra',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '抽屉右上角的操作区域',
            'en-US': 'extra',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '抽屉右上角的操作区域',
            'en-US': 'Extra actions area at corner',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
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
      {
        name: 'footer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '抽屉的页脚',
            'en-US': 'The footer for Drawer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '抽屉的页脚',
            'en-US': 'The footer for Drawer',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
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
      {
        name: 'forceRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '预渲染 Drawer 内元素',
            'en-US': 'forceRender',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '预渲染 Drawer 内元素',
            'en-US': 'Pre-render Drawer component forcibly',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'focusable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '抽屉内焦点管理的配置',
            'en-US': 'focusable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '抽屉内焦点管理的配置',
            'en-US': 'Configuration for focus management in the Drawer',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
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
            'zh-CN':
              '指定 Drawer 挂载的节点，**并在容器内展现**，false 为挂载在当前位置',
            'en-US': 'mounted node and display window for Drawer',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
        defaultValue: 'body',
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
      {
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '显示骨架屏',
            'en-US': 'Show the Skeleton',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '显示骨架屏',
            'en-US': 'Show the Skeleton',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'mask',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '遮罩效果',
            'en-US': 'Mask effect',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '遮罩效果',
            'en-US': 'Mask effect',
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
        defaultValue: true,
      },
      {
        name: 'maxSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '可拖拽的最大尺寸',
            'en-US': 'Maximum size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可拖拽的最大尺寸（宽度或高度，取决于 placement）',
            'en-US':
              'Maximum size (width or height depending on placement) when resizable',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'open',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Drawer 是否可见',
            'en-US': 'open',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Drawer 是否可见',
            'en-US': 'Whether the Drawer dialog is visible or not',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
            'en-US': 'The placement of the Drawer',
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
        name: 'push',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'push',
            'en-US': 'Nested drawers push behavior',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '用于设置多层 Drawer 的推动行为',
            'en-US': 'Nested drawers push behavior',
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
      },
      {
        name: 'resizable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否启用拖拽改变尺寸',
            'en-US': 'Enable resizable by dragging',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否启用拖拽改变尺寸',
            'en-US': 'Enable resizable by dragging',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'rootStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'rootStyle',
            'en-US': 'rootStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '可用于设置 Drawer 最外层容器的样式，和 style 的区别是作用节点包括 mask',
            'en-US':
              'Style of wrapper element which **contains mask** compare to style',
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
            'zh-CN': '预设抽屉宽度',
            'en-US': 'Preset size of drawer',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '预设抽屉宽度（或高度），default 378px 和 large 736px，或自定义数字',
            'en-US':
              'preset size of drawer, default 378px and large 736px, or a custom number',
          },
        },
        setter: [
          {
            componentName: 'RadioGroupSetter',
            props: {
              options: [
                {
                  title: 'default',
                  value: 'default',
                },
                {
                  title: 'large',
                  value: 'large',
                },
              ],
            },
          },
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 'default',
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
            'en-US': 'The title for Drawer',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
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
            'en-US': 'The z-index of the Drawer',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 1000,
      },
      {
        name: 'drawerRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义渲染抽屉',
            'en-US': 'Custom drawer content render',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义渲染抽屉',
            'en-US': 'Custom drawer content render',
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
      events: [
        {
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': '点击遮罩层或左上角叉或取消按钮的回调',
            'en-US':
              'Specify a callback that will be called when a user clicks mask, close button or Cancel button',
          },
          template:
            "onClose(...args) {\n  // Specify a callback that will be called when a user clicks mask, close button or Cancel button\n  console.log('onClose', ...args)\n}",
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
        componentName: 'Drawer',
        props: {
          title: '抽屉',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
