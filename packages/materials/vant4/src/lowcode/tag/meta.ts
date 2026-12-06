import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (tag); see https://vant-ui.github.io/vant/#/zh-CN/tag
const meta = {
  componentName: 'VanTag',
  title: {
    type: 'i18n',
    'zh-CN': '标签',
    'en-US': 'Tag',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于标记关键词和概括主要内容。',
    'en-US': 'Used to mark keywords and summarize the main content.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/tag',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '类型',
            'en-US': 'Type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '类型，可选值为 primary success danger warning',
            'en-US': 'Type, can be set to primary success danger warning',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'primary',
                value: 'primary',
              },
              {
                title: 'success',
                value: 'success',
              },
              {
                title: 'danger',
                value: 'danger',
              },
              {
                title: 'warning',
                value: 'warning',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'default',
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '大小',
            'en-US': 'Size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '大小, 可选值为 large medium',
            'en-US': 'Size, can be set to large medium',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'large',
                value: 'large',
              },
              {
                title: 'medium',
                value: 'medium',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'color',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标签颜色',
            'en-US': 'Custom color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标签颜色',
            'en-US': 'Custom color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
      },
      {
        name: 'show',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示标签',
            'en-US': 'Whether to show tag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示标签',
            'en-US': 'Whether to show tag',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'plain',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为空心样式',
            'en-US': 'plain',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为空心样式',
            'en-US': 'Whether to be plain style',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'round',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为圆角样式',
            'en-US': 'round',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为圆角样式',
            'en-US': 'Whether to be round style',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'mark',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为标记样式',
            'en-US': 'mark',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为标记样式',
            'en-US': 'Whether to be mark style',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'textColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文本颜色',
            'en-US': 'Text color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文本颜色，优先级高于 color 属性',
            'en-US': 'Text color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: 'white',
      },
      {
        name: 'closeable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为可关闭标签',
            'en-US': 'Whether to be closeable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为可关闭标签',
            'en-US': 'Whether to be closeable',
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
          name: 'onClick',
          description: {
            type: 'i18n',
            'zh-CN': '点击时触发',
            'en-US': 'Emitted when component is clicked',
          },
          template:
            "onClick(extParams) {\n  // Emitted when component is clicked\n  console.log('onClick', extParams)\n}",
        },
        {
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': '关闭标签时触发',
            'en-US': 'Emitted when close icon is clicked',
          },
          template:
            "onClose(extParams) {\n  // Emitted when close icon is clicked\n  console.log('onClose', extParams)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '标签',
        'en-US': 'Tag',
      },
      screenshot: './screenshots/tag.webp',
      schema: {
        componentName: 'VanTag',
        props: {},
        children: '标签',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
