import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (splitter); see https://element-plus.org/zh-CN/component/splitter.html
const meta = {
  componentName: 'ElSplitter',
  title: {
    type: 'i18n',
    'zh-CN': '分隔面板 beta',
    'en-US': 'Splitter',
  },
  description: {
    type: 'i18n',
    'zh-CN': '可将区域水平或垂直分隔，并可自由拖动以调整各个区域的大小。',
    'en-US':
      'Divide the area horizontally or vertically, and freely drag to adjust the size of each area.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '基础组件',
    'en-US': 'Basic',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/splitter.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'layout',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '分隔面板的布局方向',
            'en-US': 'layout',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '分隔面板的布局方向',
            'en-US': 'Layout direction of the splitter',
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
        name: 'lazy',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否使用懒加载',
            'en-US': 'lazy',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否使用懒加载',
            'en-US': 'Whether to enable lazy mode',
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
          name: 'onResizeStart',
          description: {
            type: 'i18n',
            'zh-CN': '开始调整面板大小时触发，index 是拖拽条的索引。',
            'en-US':
              'Triggered when starting to resize a panel, index is the drag bar index',
          },
          template:
            "onResizeStart(...args, extParams) {\n  // Triggered when starting to resize a panel, index is the drag bar index\n  console.log('onResizeStart', ...args)\n}",
        },
        {
          name: 'onResize',
          description: {
            type: 'i18n',
            'zh-CN': '调整面板大小时触发，index 是拖拽条的索引。',
            'en-US':
              'Triggered while resizing a panel, index is the drag bar index',
          },
          template:
            "onResize(...args, extParams) {\n  // Triggered while resizing a panel, index is the drag bar index\n  console.log('onResize', ...args)\n}",
        },
        {
          name: 'onResizeEnd',
          description: {
            type: 'i18n',
            'zh-CN': '面板调整大小结束时触发，index 是拖拽条的索引。',
            'en-US':
              'Triggered when panel resizing ends, index is the drag bar index',
          },
          template:
            "onResizeEnd(...args, extParams) {\n  // Triggered when panel resizing ends, index is the drag bar index\n  console.log('onResizeEnd', ...args)\n}",
        },
        {
          name: 'onCollapse',
          description: {
            type: 'i18n',
            'zh-CN': '当面板折叠时触发，index 是拖拽条的索引。',
            'en-US':
              'Triggered when a panel is collapsed, index is the drag bar index',
          },
          template:
            "onCollapse(...args, extParams) {\n  // Triggered when a panel is collapsed, index is the drag bar index\n  console.log('onCollapse', ...args)\n}",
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
        'zh-CN': '分隔面板 beta',
        'en-US': 'Splitter',
      },
      screenshot: './screenshots/splitter.webp',
      schema: {
        componentName: 'ElSplitter',
        props: {
          style: {
            height: '120px',
          },
        },
        children: [
          {
            componentName: 'ElSplitterPanel',
            props: {},
            children: '面板一',
          },
          {
            componentName: 'ElSplitterPanel',
            props: {},
            children: '面板二',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
