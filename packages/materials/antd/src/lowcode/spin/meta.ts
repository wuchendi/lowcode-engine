import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (spin); see https://ant.design/components/spin-cn
const meta = {
  componentName: 'Spin',
  title: '加载中',
  group: 'Ant Design 组件',
  category: '反馈',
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
          tip: '延迟显示加载效果的时间（防止闪烁）',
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
            'en-US': 'description',
          },
          tip: '可以自定义描述文案',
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
          tip: '显示带有 Spin 组件的背景',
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
          tip: '加载指示符',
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
            'en-US': 'percent',
          },
          tip: '展示进度，当设置 percent="auto" 时会预估一个永远不会停止的进度',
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
            'en-US': 'size',
          },
          tip: '组件大小，可选值为 small medium large',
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
            'en-US': 'spinning',
          },
          tip: '是否为加载中状态',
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
      title: '加载中',
      screenshot: './screenshots/spin.webp',
      schema: {
        componentName: 'Spin',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
