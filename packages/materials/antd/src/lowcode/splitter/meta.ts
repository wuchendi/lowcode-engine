import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (splitter); see https://ant.design/components/splitter-cn
const meta = {
  componentName: 'Splitter',
  title: '分隔面板',
  group: 'Ant Design 组件',
  category: '布局',
  docUrl: 'https://ant.design/components/splitter-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'collapsible',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'collapsible',
            'en-US': 'collapsible',
          },
          tip: 'motion 是否开启折叠动画，icon 自定义折叠图标。可在自定义图标上设置 aria-label 覆盖本地化的控件名称',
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
        name: 'destroyOnHidden',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '折叠时',
            'en-US': 'destroyOnHidden',
          },
          tip: '折叠时（size 为 0）销毁面板内容，应用于所有面板，可在单个面板上覆盖',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'draggerIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '拖拽图标',
            'en-US': 'draggerIcon',
          },
          tip: '拖拽图标',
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
        name: 'lazy',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '延迟渲染模式',
            'en-US': 'lazy',
          },
          tip: '延迟渲染模式',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'orientation',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '布局方向',
            'en-US': 'orientation',
          },
          tip: '布局方向',
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'horizontal',
                value: 'horizontal',
              },
              {
                title: 'vertical',
                value: 'vertical',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'horizontal',
      },
      {
        name: 'vertical',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '排列方向',
            'en-US': 'vertical',
          },
          tip: '排列方向，与 orientation 同时存在，以 orientation 优先',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onCollapse',
          description: '展开-收起时回调',
          template:
            "onCollapse(...args) {\n  // 展开-收起时回调\n  console.log('onCollapse', ...args)\n}",
        },
        {
          name: 'onDraggerDoubleClick',
          description: '双击拖拽条回调',
          template:
            "onDraggerDoubleClick(...args) {\n  // 双击拖拽条回调\n  console.log('onDraggerDoubleClick', ...args)\n}",
        },
        {
          name: 'onResize',
          description: '面板大小变化回调',
          template:
            "onResize(...args) {\n  // 面板大小变化回调\n  console.log('onResize', ...args)\n}",
        },
        {
          name: 'onResizeEnd',
          description: '拖拽结束回调',
          template:
            "onResizeEnd(...args) {\n  // 拖拽结束回调\n  console.log('onResizeEnd', ...args)\n}",
        },
        {
          name: 'onResizeStart',
          description: '开始拖拽之前回调',
          template:
            "onResizeStart(...args) {\n  // 开始拖拽之前回调\n  console.log('onResizeStart', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '分隔面板',
      screenshot: './screenshots/splitter.webp',
      schema: {
        componentName: 'Splitter',
        props: {
          style: {
            height: '120px',
          },
        },
        children: [
          {
            componentName: 'Splitter.Panel',
            props: {},
          },
          {
            componentName: 'Splitter.Panel',
            props: {},
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
