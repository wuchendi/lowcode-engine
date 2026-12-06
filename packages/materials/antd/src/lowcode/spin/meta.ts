import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (spin); see https://ant.design/components/spin-cn
const meta = {
  componentName: 'Spin',
  title: {
    type: 'i18n',
    'zh-CN': '加载中',
    'en-US': 'Spin',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于页面和区块的加载中状态。',
    'en-US': 'Used for the loading status of a page or a block.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '反馈',
    'en-US': 'Feedback',
  },
  docUrl: 'https://ant.design/components/spin-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'delay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '延迟显示加载效果的时间',
            'en-US': 'delay',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '延迟显示加载效果的时间（防止闪烁）',
            'en-US':
              'Specifies a delay in milliseconds for loading state (prevent flush)',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'description',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '可以自定义描述文案',
            'en-US': 'Customize description content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可以自定义描述文案',
            'en-US': 'Customize description content',
          },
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
        name: 'fullscreen',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'fullscreen',
            'en-US': 'fullscreen',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '显示带有 Spin 组件的背景',
            'en-US': 'Display a backdrop with the Spin component',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'indicator',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '加载指示符',
            'en-US': 'indicator',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '加载指示符',
            'en-US': 'React node of the spinning indicator',
          },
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
        name: 'percent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '展示进度',
            'en-US': 'The progress percentage',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '展示进度，当设置 percent="auto" 时会预估一个永远不会停止的进度',
            'en-US':
              'The progress percentage, when set to auto, it will be an indeterminate progress',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '组件大小',
            'en-US': 'The size of Spin',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '组件大小，可选值为 small medium large',
            'en-US': 'The size of Spin, options: small, medium and large',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'small',
                value: 'small',
              },
              {
                title: 'medium',
                value: 'medium',
              },
              {
                title: 'large',
                value: 'large',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'medium',
      },
      {
        name: 'spinning',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为加载中状态',
            'en-US': 'Whether Spin is visible',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为加载中状态',
            'en-US': 'Whether Spin is visible',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
        'zh-CN': '加载中',
        'en-US': 'Spin',
      },
      screenshot: './screenshots/spin.webp',
      schema: {
        componentName: 'Spin',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
