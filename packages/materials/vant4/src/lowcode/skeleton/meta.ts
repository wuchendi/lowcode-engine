import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (skeleton); see https://vant-ui.github.io/vant/#/zh-CN/skeleton
const meta = {
  componentName: 'VanSkeleton',
  title: {
    type: 'i18n',
    'zh-CN': '骨架屏',
    'en-US': 'Skeleton',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于在内容加载过程中展示一组占位图形。',
    'en-US':
      'Used to display a set of placeholder graphics during the content loading process.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/skeleton',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'row',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '段落占位图行数',
            'en-US': 'Row count',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '段落占位图行数',
            'en-US': 'Row count',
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
        defaultValue: '0',
      },
      {
        name: 'rowWidth',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '段落占位图宽度',
            'en-US': 'Row width',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '段落占位图宽度，可传数组来设置每一行的宽度',
            'en-US': 'Row width, can be array',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
        defaultValue: '100%',
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示标题占位图',
            'en-US': 'title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示标题占位图',
            'en-US': 'Whether to show title placeholder',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'avatar',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示头像占位图',
            'en-US': 'avatar',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示头像占位图',
            'en-US': 'Whether to show avatar placeholder',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示骨架屏',
            'en-US': 'Whether to show skeleton',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示骨架屏，传 false 时会展示子组件内容',
            'en-US':
              'Whether to show skeleton, pass false to show child component',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'animate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启动画',
            'en-US': 'Whether to enable animation',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启动画',
            'en-US': 'Whether to enable animation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'round',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'round',
            'en-US': 'round',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否将标题和段落显示为圆角风格',
            'en-US': 'Whether to show round title and paragraph',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'titleWidth',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标题占位图宽度',
            'en-US': 'Title width',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题占位图宽度',
            'en-US': 'Title width',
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
        defaultValue: '40%',
      },
      {
        name: 'avatarSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '头像占位图大小',
            'en-US': 'Size of avatar placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '头像占位图大小',
            'en-US': 'Size of avatar placeholder',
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
        defaultValue: '32px',
      },
      {
        name: 'avatarShape',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '头像占位图形状',
            'en-US': 'Shape of avatar placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '头像占位图形状，可选值为 square',
            'en-US': 'Shape of avatar placeholder, can be set to square',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'round',
      },
      {
        name: 'template',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义内容',
            'en-US': 'Custom content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义内容',
            'en-US': 'Custom content',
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
      noPlaceholder: true,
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
        componentName: 'VanSkeleton',
        props: {
          title: true,
          row: 3,
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
