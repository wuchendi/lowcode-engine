import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (pull-refresh); see https://vant-ui.github.io/vant/#/zh-CN/pull-refresh
const meta = {
  componentName: 'VanPullRefresh',
  title: {
    type: 'i18n',
    'zh-CN': '下拉刷新',
    'en-US': 'PullRefresh',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于提供下拉刷新的交互操作。',
    'en-US': 'Used to provide interactive operations for pull-down refresh.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '反馈组件',
    'en-US': 'Action Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/pull-refresh',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否处于加载中状态',
            'en-US': 'Loading status',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否处于加载中状态',
            'en-US': 'Loading status',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'pullingText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下拉过程提示文案',
            'en-US': 'pullingText',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉过程提示文案',
            'en-US': 'Text to show when pulling',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'loosingText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '释放过程提示文案',
            'en-US': 'loosingText',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '释放过程提示文案',
            'en-US': 'Text to show when loosing',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'loadingText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '加载过程提示文案',
            'en-US': 'loadingText',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '加载过程提示文案',
            'en-US': 'Text to show when loading',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'successText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '刷新成功提示文案',
            'en-US': 'successText',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '刷新成功提示文案',
            'en-US': 'Text to show when loading success',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'successDuration',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '刷新成功提示展示时长',
            'en-US': 'Success text display duration',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '刷新成功提示展示时长(ms)',
            'en-US': 'Success text display duration(ms)',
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
        defaultValue: '500',
      },
      {
        name: 'animationDuration',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '动画时长',
            'en-US': 'Animation duration',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '动画时长',
            'en-US': 'Animation duration',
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
        name: 'headHeight',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '顶部内容高度',
            'en-US': 'Height of head',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '顶部内容高度',
            'en-US': 'Height of head',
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
        defaultValue: '50',
      },
      {
        name: 'pullDistance',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '触发下拉刷新的距离',
            'en-US': 'pullDistance',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '触发下拉刷新的距离',
            'en-US': 'The distance to trigger the pull refresh',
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
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用下拉刷新',
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用下拉刷新',
            'en-US': 'Whether to disable pull refresh',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'normal',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '非下拉状态时顶部内容',
            'en-US': 'normal',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '非下拉状态时顶部内容',
            'en-US': 'Content of head when at normal status',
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
        name: 'pulling',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下拉过程中顶部内容',
            'en-US': 'pulling',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉过程中顶部内容',
            'en-US': 'Content of head when at pulling',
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
        name: 'loosing',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '释放过程中顶部内容',
            'en-US': 'loosing',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '释放过程中顶部内容',
            'en-US': 'Content of head when at loosing',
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
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '加载过程中顶部内容',
            'en-US': 'loading',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '加载过程中顶部内容',
            'en-US': 'Content of head when at loading',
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
        name: 'success',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '刷新成功提示内容',
            'en-US': 'success',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '刷新成功提示内容',
            'en-US': 'Content of head when succeed',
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
          name: 'onRefresh',
          description: {
            type: 'i18n',
            'zh-CN': '下拉刷新时触发',
            'en-US': 'Emitted after pulling refresh',
          },
          template:
            "onRefresh(extParams) {\n  // Emitted after pulling refresh\n  console.log('onRefresh', extParams)\n}",
        },
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '拖动时或状态改变时触发',
            'en-US': 'Emitted when draging or status changed',
          },
          template:
            "onChange(extParams) {\n  // Emitted when draging or status changed\n  console.log('onChange', extParams)\n}",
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
        'zh-CN': '下拉刷新',
        'en-US': 'PullRefresh',
      },
      screenshot: './screenshots/pull-refresh.webp',
      schema: {
        componentName: 'VanPullRefresh',
        props: {},
        children: '下拉刷新',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
