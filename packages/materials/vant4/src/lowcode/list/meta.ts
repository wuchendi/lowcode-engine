import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (list); see https://vant-ui.github.io/vant/#/zh-CN/list
const meta = {
  componentName: 'VanList',
  title: {
    type: 'i18n',
    'zh-CN': '列表',
    'en-US': 'List',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '瀑布流滚动加载，用于展示长列表，当列表即将滚动到底部时，会触发事件并加载更多列表项。',
    'en-US': 'A list component to show items and control loading status.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '展示组件',
    'en-US': 'Display Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/list',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model:loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否处于加载状态',
            'en-US': 'v-model:loading',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否处于加载状态，加载过程中不触发 load 事件',
            'en-US':
              'Whether to show loading info, the load event will not be Emitted when loading',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'v-model:error',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否加载失败',
            'en-US': 'Whether loading is error',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否加载失败，加载失败后点击错误提示可以重新触发 load 事件',
            'en-US':
              'Whether loading is error, the load event will be Emitted only when error text clicked',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'finished',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否已加载完成',
            'en-US': 'Whether loading is finished',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否已加载完成，加载完成后不再触发 load 事件',
            'en-US':
              'Whether loading is finished, the load event will not be Emitted when finished',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'offset',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'offset',
            'en-US': 'offset',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '滚动条与底部距离小于 offset 时触发 load 事件',
            'en-US':
              'The load event will be Emitted when the distance between the scrollbar and the bottom is less than offset',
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
        defaultValue: '300',
      },
      {
        name: 'loadingText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '加载过程中的提示文案',
            'en-US': 'Loading text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '加载过程中的提示文案',
            'en-US': 'Loading text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'finishedText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '加载完成后的提示文案',
            'en-US': 'Finished text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '加载完成后的提示文案',
            'en-US': 'Finished text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'errorText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '加载失败后的提示文案',
            'en-US': 'Error loaded text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '加载失败后的提示文案',
            'en-US': 'Error loaded text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'immediateCheck',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'immediateCheck',
            'en-US': 'immediateCheck',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在初始化时立即执行滚动位置检查',
            'en-US':
              'Whether to check loading position immediately after mounted',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用滚动加载',
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用滚动加载',
            'en-US': 'Whether to disable the load event',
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
            'zh-CN': '滚动触发加载的方向',
            'en-US': 'Scroll direction',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '滚动触发加载的方向，可选值为 up',
            'en-US': 'Scroll direction, can be set to up',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'down',
      },
      {
        name: 'scroller',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定需要监听滚动事件的节点',
            'en-US': 'scroller',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定需要监听滚动事件的节点，默认为最近的父级滚动节点',
            'en-US':
              'Specifies the node that needs to listen for scroll events, defaults to the nearest parent scroll node',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义底部加载中提示',
            'en-US': 'Custom loading tips',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义底部加载中提示',
            'en-US': 'Custom loading tips',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
      },
      {
        name: 'error',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义加载失败后的提示文案',
            'en-US': 'Custom error tips',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义加载失败后的提示文案',
            'en-US': 'Custom error tips',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onLoad',
          description: {
            type: 'i18n',
            'zh-CN': '滚动条与底部距离小于 offset 时触发',
            'en-US':
              'Emitted when the distance between the scrollbar and the bottom is less than offset',
          },
          template:
            "onLoad(extParams) {\n  // Emitted when the distance between the scrollbar and the bottom is less than offset\n  console.log('onLoad', extParams)\n}",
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
        'zh-CN': '列表',
        'en-US': 'List',
      },
      screenshot: './screenshots/list.webp',
      schema: {
        componentName: 'VanList',
        props: {},
        children: '列表',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
