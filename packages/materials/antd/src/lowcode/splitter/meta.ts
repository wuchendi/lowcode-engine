import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (splitter); see https://ant.design/components/splitter-cn
const meta = {
  componentName: 'Splitter',
  title: {
    type: 'i18n',
    'zh-CN': '分隔面板',
    'en-US': 'Splitter',
  },
  description: {
    type: 'i18n',
    'zh-CN': '自由切分指定区域',
    'en-US': 'Resizable split panel layout',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '布局',
    'en-US': 'Layout',
  },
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
          tip: {
            type: 'i18n',
            'zh-CN':
              'motion 是否开启折叠动画，icon 自定义折叠图标。可在自定义图标上设置 aria-label 覆盖本地化的控件名称',
            'en-US':
              'motion to enable collapse animation, icon to customize collapse icons. Set aria-label on a custom icon to override the localized control name',
          },
        },
        setter: 'JsonSetter',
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
          tip: {
            type: 'i18n',
            'zh-CN':
              '折叠时（size 为 0）销毁面板内容，应用于所有面板，可在单个面板上覆盖',
            'en-US':
              'Destroy panel content when collapsed (size is 0). Applies to all panels, can be overridden per panel',
          },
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
            'en-US': 'Custom dragger icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '拖拽图标',
            'en-US': 'custom dragger icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd',
              component: 'Icon',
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
          {
            componentName: 'StringSetter',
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
            'en-US': 'Lazy mode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '延迟渲染模式',
            'en-US': 'Lazy mode',
          },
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
            'en-US': 'Orientation direction',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '布局方向',
            'en-US': 'Orientation direction',
          },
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
            'en-US': 'Orientation',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '排列方向，与 orientation 同时存在，以 orientation 优先',
            'en-US':
              'Orientation. Simultaneously existing with orientation, orientation takes priority',
          },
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
          description: {
            type: 'i18n',
            'zh-CN': '展开-收起时回调',
            'en-US': 'Callback when expanding or collapsing',
          },
          template:
            "onCollapse(...args) {\n  // Callback when expanding or collapsing\n  console.log('onCollapse', ...args)\n}",
        },
        {
          name: 'onDraggerDoubleClick',
          description: {
            type: 'i18n',
            'zh-CN': '双击拖拽条回调',
            'en-US': 'Callback triggered when the dragger is double-clicked',
          },
          template:
            "onDraggerDoubleClick(...args) {\n  // Callback triggered when the dragger is double-clicked\n  console.log('onDraggerDoubleClick', ...args)\n}",
        },
        {
          name: 'onResize',
          description: {
            type: 'i18n',
            'zh-CN': '面板大小变化回调',
            'en-US': 'Panel size change callback',
          },
          template:
            "onResize(...args) {\n  // Panel size change callback\n  console.log('onResize', ...args)\n}",
        },
        {
          name: 'onResizeEnd',
          description: {
            type: 'i18n',
            'zh-CN': '拖拽结束回调',
            'en-US': 'Drag end callback',
          },
          template:
            "onResizeEnd(...args) {\n  // Drag end callback\n  console.log('onResizeEnd', ...args)\n}",
        },
        {
          name: 'onResizeStart',
          description: {
            type: 'i18n',
            'zh-CN': '开始拖拽之前回调',
            'en-US': 'Callback before dragging starts',
          },
          template:
            "onResizeStart(...args) {\n  // Callback before dragging starts\n  console.log('onResizeStart', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '分隔面板',
        'en-US': 'Splitter',
      },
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
