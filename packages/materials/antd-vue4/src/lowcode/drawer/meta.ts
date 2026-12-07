import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (drawer); see https://antdv.com/components/drawer-cn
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
  docUrl: 'https://antdv.com/components/drawer-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'autofocus',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'autofocus',
            'en-US': 'autofocus',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '抽屉展开后是否将焦点切换至其 Dom 节点',
            'en-US': 'Whether Drawer should get focused after open',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'closable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示左上角的关闭按钮',
            'en-US': 'Whether a close',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示左上角的关闭按钮',
            'en-US':
              'Whether a close (x) button is visible on top left of the Drawer dialog or not',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
            'zh-CN': '自定义关闭图标',
            'en-US': 'Custom close icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd',
              component: 'AIcon',
              nameProp: 'type',
            },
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
        name: 'contentWrapperStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'contentWrapperStyle',
            'en-US': 'contentWrapperStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可用于设置 Drawer 包裹内容部分的样式',
            'en-US': 'Style of the drawer wrapper of content part',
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
        name: 'footerStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '抽屉页脚部件的样式',
            'en-US': 'footerStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '抽屉页脚部件的样式',
            'en-US': 'Style of the drawer footer part',
          },
        },
        setter: 'StringSetter',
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
            'en-US': 'Prerender Drawer component forcely',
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
            'zh-CN':
              '指定 Drawer 挂载的节点，**并在容器内展现** | () => HTMLElement | Selectors',
            'en-US': 'mounted node and display window for Drawer',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'JsonSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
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
        setter: 'StringSetter',
        supportVariable: true,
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
            'en-US': 'Placement is top or bottom, height of the Drawer dialog',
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
        defaultValue: '378',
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
            'en-US': 'Whether to show mask or not',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
              'Clicking on the mask (area outside the Drawer) to close the Drawer or not',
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
            'en-US': "Style for Drawer's mask element",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
        name: 'rootClassName',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '对话框外层容器的类名',
            'en-US': 'rootClassName',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '对话框外层容器的类名',
            'en-US': 'The class name of the container of the Drawer dialog',
          },
        },
        setter: 'StringSetter',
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
            'en-US': 'Presetted size of drawer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '预设抽屉宽度（或高度），default 378px 和 large 736px',
            'en-US': 'presetted size of drawer, default 378px and large 736px',
          },
        },
        setter: {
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
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'v-model:open',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Drawer 是否可见',
            'en-US': 'v-model:open',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Drawer 是否可见',
            'en-US': 'Whether the Drawer dialog is visible or not',
          },
        },
        setter: 'BoolSetter',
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
            'en-US': 'Width of the Drawer dialog',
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
        defaultValue: '378',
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
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onAfterOpenChange',
          description: {
            type: 'i18n',
            'zh-CN': '切换抽屉时动画结束后的回调',
            'en-US':
              'Callback after the animation ends when switching drawers.',
          },
          template:
            "onAfterOpenChange(...args, extParams) {\n  // Callback after the animation ends when switching drawers.\n  console.log('onAfterOpenChange', ...args)\n}",
        },
        {
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': '点击遮罩层或左上角叉或取消按钮的回调',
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
