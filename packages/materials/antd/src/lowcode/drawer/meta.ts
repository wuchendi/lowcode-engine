import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (drawer); see https://ant.design/components/drawer-cn
const meta = {
  componentName: 'Drawer',
  title: '抽屉',
  group: 'Ant Design 组件',
  category: '反馈',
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
          tip: '切换抽屉时动画结束后的回调',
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
          tip: '是否显示关闭按钮。可通过 placement 配置其位置',
        },
        setter: [
          {
            componentName: 'RadioGroupSetter',
            props: {
              options: [
                {
                  title: 'start',
                  value: 'start',
                },
                {
                  title: 'end',
                  value: 'end',
                },
              ],
            },
          },
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'JsonSetter',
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
          tip: '关闭时销毁 Drawer 里的子元素',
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
          tip: '抽屉右上角的操作区域',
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
            'en-US': 'footer',
          },
          tip: '抽屉的页脚',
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
          tip: '预渲染 Drawer 内元素',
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
          tip: '抽屉内焦点管理的配置',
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
        name: 'getContainer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'getContainer',
            'en-US': 'getContainer',
          },
          tip: '指定 Drawer 挂载的节点，**并在容器内展现**，false 为挂载在当前位置',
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
          tip: '是否支持键盘 esc 关闭',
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
            'en-US': 'loading',
          },
          tip: '显示骨架屏',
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
            'en-US': 'mask',
          },
          tip: '遮罩效果',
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
            'en-US': 'maxSize',
          },
          tip: '可拖拽的最大尺寸（宽度或高度，取决于 placement）',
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
          tip: 'Drawer 是否可见',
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
          tip: '抽屉的方向',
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
            'en-US': 'push',
          },
          tip: '用于设置多层 Drawer 的推动行为',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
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
            'en-US': 'resizable',
          },
          tip: '是否启用拖拽改变尺寸',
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
          tip: '可用于设置 Drawer 最外层容器的样式，和 style 的区别是作用节点包括 mask',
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
            'en-US': 'size',
          },
          tip: '预设抽屉宽度（或高度），default 378px 和 large 736px，或自定义数字',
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
            'en-US': 'title',
          },
          tip: '标题',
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
          tip: '设置 Drawer 的 z-index',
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
            'en-US': 'drawerRender',
          },
          tip: '自定义渲染抽屉',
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
          description: '点击遮罩层或左上角叉或取消按钮的回调',
          template:
            "onClose(...args) {\n  // 点击遮罩层或左上角叉或取消按钮的回调\n  console.log('onClose', ...args)\n}",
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
      title: '抽屉',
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
