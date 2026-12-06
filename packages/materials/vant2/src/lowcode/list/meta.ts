import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (list); see https://vant-ui.github.io/vant/v2/#/zh-CN/list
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
  docUrl: 'https://vant-ui.github.io/vant/v2/#/zh-CN/list',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否处于加载状态',
            'en-US': 'v-model',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否处于加载状态，加载过程中不触发load事件',
            'en-US':
              'Whether to show loading info，the load event will not be Emitted when loading',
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
            'en-US': 'finished',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否已加载完成，加载完成后不再触发load事件',
            'en-US':
              'Whether loading is finished，the load event will not be Emitted when finished',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'error',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否加载失败',
            'en-US': 'error',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否加载失败，加载失败后点击错误提示可以重新触发load事件，必须使用sync修饰符',
            'en-US':
              'Whether loading is error，the load event will be Emitted only when error text clicked, the sync modifier is needed',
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
            'zh-CN': '滚动条与底部距离小于 offset 时触发load事件',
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
        name: 'direction',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '滚动触发加载的方向',
            'en-US': 'direction',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '滚动触发加载的方向，可选值为up',
            'en-US': 'Scroll direction，can be set to up',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'down',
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
