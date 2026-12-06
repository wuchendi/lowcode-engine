import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (text); see https://element-plus.org/zh-CN/component/text.html
const meta = {
  componentName: 'ElText',
  title: {
    type: 'i18n',
    'zh-CN': 'Text',
    'en-US': 'Text',
  },
  description: {
    type: 'i18n',
    'zh-CN': '文本的常见操作',
    'en-US': 'Used for text.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '基础组件',
    'en-US': 'Basic',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/text.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '类型',
            'en-US': 'Text type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '类型',
            'en-US': 'text type',
          },
        },
        setter: {
          componentName: 'SelectSetter',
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
                title: 'warning',
                value: 'warning',
              },
              {
                title: 'danger',
                value: 'danger',
              },
              {
                title: 'info',
                value: 'info',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '大小',
            'en-US': 'Text size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '大小',
            'en-US': 'text size',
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
                title: 'default',
                value: 'default',
              },
              {
                title: 'small',
                value: 'small',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'default',
      },
      {
        name: 'truncated',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '显示省略号',
            'en-US': 'Render ellipsis',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '显示省略号',
            'en-US': 'render ellipsis',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'lineClamp',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'lineClamp',
            'en-US': 'Maximum lines',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'maximum lines',
            'en-US': 'maximum lines',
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
        name: 'tag',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义元素标签',
            'en-US': 'Custom element tag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义元素标签',
            'en-US': 'custom element tag',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'span',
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
        'zh-CN': 'Text',
        'en-US': 'Text',
      },
      screenshot: './screenshots/text.webp',
      schema: {
        componentName: 'ElText',
        props: {},
        children: 'Text',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
