import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (highlight); see https://vant-ui.github.io/vant/#/zh-CN/highlight
const meta = {
  componentName: 'VanHighlight',
  title: {
    type: 'i18n',
    'zh-CN': '高亮文本',
    'en-US': 'Highlight',
  },
  description: {
    type: 'i18n',
    'zh-CN': '高亮指定文本内容。请升级 vant 到 >= 4.8.0 版本来使用该组件。',
    'en-US':
      'Highlight the specified text content. Please upgrade vant to >= v4.8.0 before using this component.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/highlight',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'autoEscape',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否自动转义',
            'en-US': 'autoEscape',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否自动转义',
            'en-US': 'Whether to automatically escape',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'caseSensitive',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否区分大小写',
            'en-US': 'Is case sensitive',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否区分大小写',
            'en-US': 'Is case sensitive',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'highlightClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '高亮元素的类名',
            'en-US': 'highlightClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '高亮元素的类名',
            'en-US': 'Class name of the highlight element',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'highlightTag',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'highlightTag',
            'en-US': 'highlightTag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '高亮元素对应的 HTML 标签名',
            'en-US': 'HTML Tag of highlighted element',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'span',
      },
      {
        name: 'keywords',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '期望高亮的文本',
            'en-US': 'Expected highlighted text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '期望高亮的文本',
            'en-US': 'Expected highlighted text',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'sourceString',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '源文本',
            'en-US': 'Source text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '源文本',
            'en-US': 'Source text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'tag',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tag',
            'en-US': 'tag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '根节点对应的 HTML 标签名',
            'en-US': 'HTML Tag of root element',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'div',
      },
      {
        name: 'unhighlightClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '非高亮元素的类名',
            'en-US': 'unhighlightClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '非高亮元素的类名',
            'en-US': 'Class name of the unhighlight element',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'unhighlightTag',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'unhighlightTag',
            'en-US': 'unhighlightTag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '非高亮元素对应的 HTML 标签名',
            'en-US': 'HTML Tag of unhighlighted element',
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
        'zh-CN': '高亮文本',
        'en-US': 'Highlight',
      },
      screenshot: './screenshots/highlight.webp',
      schema: {
        componentName: 'VanHighlight',
        props: {
          keywords: '高亮',
          sourceString: '这是一段高亮文本',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
