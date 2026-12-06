import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (divider); see https://ant.design/components/divider-cn
const meta = {
  componentName: 'Divider',
  title: {
    type: 'i18n',
    'zh-CN': '分割线',
    'en-US': 'Divider',
  },
  description: {
    type: 'i18n',
    'zh-CN': '区隔内容的分割线。',
    'en-US': 'A divider line separates different content.',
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
  docUrl: 'https://ant.design/components/divider-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'dashed',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否虚线',
            'en-US': 'Whether line is dashed',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否虚线',
            'en-US': 'Whether line is dashed',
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
            'zh-CN': '水平或垂直类型',
            'en-US': 'orientation',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '水平或垂直类型',
            'en-US': 'Whether line is horizontal or vertical',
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
        name: 'plain',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文字是否显示为普通正文样式',
            'en-US': 'plain',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文字是否显示为普通正文样式',
            'en-US': 'Divider text show as plain style',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '间距大小',
            'en-US': 'The size of divider',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '间距大小，仅对水平布局有效',
            'en-US': 'The size of divider. Only valid for horizontal layout',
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
      },
      {
        name: 'titlePlacement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '分割线标题的位置',
            'en-US': 'titlePlacement',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '分割线标题的位置',
            'en-US': 'The position of title inside divider',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'start',
                value: 'start',
              },
              {
                title: 'end',
                value: 'end',
              },
              {
                title: 'center',
                value: 'center',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'center',
      },
      {
        name: 'variant',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '分割线是虚线、点线还是实线',
            'en-US': 'Whether line is dashed',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '分割线是虚线、点线还是实线',
            'en-US': 'Whether line is dashed, dotted or solid',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'dashed',
                value: 'dashed',
              },
              {
                title: 'dotted',
                value: 'dotted',
              },
              {
                title: 'solid',
                value: 'solid',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'solid',
      },
      {
        name: 'vertical',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否垂直',
            'en-US': 'Orientation',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否垂直，和 orientation 同时配置以 orientation 优先',
            'en-US':
              'Orientation, Simultaneously configure with orientation and prioritize orientation',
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
      events: [],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '分割线',
        'en-US': 'Divider',
      },
      screenshot: './screenshots/divider.webp',
      schema: {
        componentName: 'Divider',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
