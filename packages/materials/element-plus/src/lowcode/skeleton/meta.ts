import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (skeleton); see https://element-plus.org/zh-CN/component/skeleton.html
const meta = {
  componentName: 'ElSkeleton',
  title: {
    type: 'i18n',
    'zh-CN': '骨架屏',
    'en-US': 'Skeleton',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '在需要等待加载内容的位置设置一个骨架屏，某些场景下比 Loading 的视觉效果更好。',
    'en-US':
      'When loading data, and you need a rich experience for visual and interactions for your end users, you can choose skeleton.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/skeleton.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'animated',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否使用动画',
            'en-US': 'Whether showing the animation',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否使用动画',
            'en-US': 'whether showing the animation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'count',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '渲染多少个 template',
            'en-US': 'count',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '渲染多少个 template, 建议使用尽可能小的数字',
            'en-US': 'how many fake items to render to the DOM',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 1,
      },
      {
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'loading',
            'en-US': 'loading',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示加载结束后的 DOM 结构',
            'en-US': 'whether showing the real DOM',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'rows',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '骨架屏段落数量',
            'en-US': 'Numbers of the row',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '骨架屏段落数量',
            'en-US':
              'numbers of the row, only useful when no template slot were given',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 3,
      },
      {
        name: 'throttle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '渲染延迟',
            'en-US': 'throttle',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '渲染延迟（以毫秒为单位）数字代表延迟显示, 也可以设置为延迟隐藏, 例如 { leading: 500, trailing: 500 } 当需要控制初始加载值时，您可以设置 { initVal: true }',
            'en-US':
              'rendering delay in milliseconds. Numbers represent delayed display, and can also be set to delay hide, for example { leading: 500, trailing: 500 }. When needing to control the initial value of loading, you can set { initVal: true }',
          },
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'template',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'template',
            'en-US': 'template',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '渲染 skeleton 模板的内容',
            'en-US': 'content as rendering skeleton template',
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
      events: [],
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
        'zh-CN': '骨架屏',
        'en-US': 'Skeleton',
      },
      screenshot: './screenshots/skeleton.webp',
      schema: {
        componentName: 'ElSkeleton',
        props: {},
        children: '骨架屏',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
