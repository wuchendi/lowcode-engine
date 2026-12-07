import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (index-bar); see https://vant-ui.github.io/vant/#/zh-CN/index-bar
const meta = {
  componentName: 'VanIndexBar',
  title: {
    type: 'i18n',
    'zh-CN': '索引栏',
    'en-US': 'IndexBar',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于列表的索引分类显示和快速定位。',
    'en-US': 'Used for indexed sorting display and quick positioning of lists.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '导航组件',
    'en-US': 'Navigation Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/index-bar',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'indexList',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '索引字符列表',
            'en-US': 'Index List',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '索引字符列表',
            'en-US': 'Index List',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'StringSetter',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'zIndex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'z-index 层级',
            'en-US': 'Z-index',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'z-index 层级',
            'en-US': 'z-index',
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
        defaultValue: '1',
      },
      {
        name: 'sticky',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启锚点自动吸顶',
            'en-US': 'sticky',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启锚点自动吸顶',
            'en-US': 'Whether to enable anchor sticky top',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'stickyOffsetTop',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '锚点自动吸顶时与顶部的距离',
            'en-US': 'stickyOffsetTop',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '锚点自动吸顶时与顶部的距离',
            'en-US': 'Anchor offset top when sticky',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'highlightColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '索引字符高亮颜色',
            'en-US': 'highlightColor',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '索引字符高亮颜色',
            'en-US': 'Index character highlight color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#1989fa',
      },
      {
        name: 'teleport',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定索引栏挂载的节点',
            'en-US': 'teleport',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定索引栏挂载的节点',
            'en-US':
              'Specifies a target element where IndexBar will be mounted',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onSelect',
          description: {
            type: 'i18n',
            'zh-CN': '点击索引栏的字符时触发',
            'en-US': 'Emitted when an index is selected',
          },
          template:
            "onSelect(extParams) {\n  // Emitted when an index is selected\n  console.log('onSelect', extParams)\n}",
        },
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '当前高亮的索引字符变化时触发',
            'en-US': 'Emitted when active index changed',
          },
          template:
            "onChange(extParams) {\n  // Emitted when active index changed\n  console.log('onChange', extParams)\n}",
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
        'zh-CN': '索引栏',
        'en-US': 'IndexBar',
      },
      screenshot: './screenshots/index-bar.webp',
      schema: {
        componentName: 'VanIndexBar',
        children: [
          {
            componentName: 'VanIndexAnchor',
            props: {
              index: 'A',
            },
          },
          {
            componentName: 'VanCell',
            props: {
              title: '文本',
            },
          },
          {
            componentName: 'VanIndexAnchor',
            props: {
              index: 'B',
            },
          },
          {
            componentName: 'VanCell',
            props: {
              title: '文本',
            },
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
