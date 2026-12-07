import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (comment); see https://1x.antdv.com/components/comment-cn/
const meta = {
  componentName: 'AComment',
  title: {
    type: 'i18n',
    'zh-CN': '评论',
    'en-US': 'Comment',
  },
  description: {
    type: 'i18n',
    'zh-CN': '对网站内容的反馈、评价和讨论。',
    'en-US':
      'A comment displays user feedback and discussion to website content.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data Display',
  },
  docUrl: 'https://1x.antdv.com/components/comment-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'actions',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'actions',
            'en-US': 'actions',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '在评论内容下面呈现的操作项列表',
            'en-US': 'List of action items rendered below the comment content',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'author',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '要显示为注释作者的元素',
            'en-US': 'author',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '要显示为注释作者的元素',
            'en-US': 'The element to display as the comment author',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'avatar',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'avatar',
            'en-US': 'avatar',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '要显示为评论头像的元素 - 通常是 antd Avatar 或者 src',
            'en-US':
              'The element to display as the comment avatar - generally an antd Avatar or src',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'content',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '评论的主要内容',
            'en-US': 'content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '评论的主要内容',
            'en-US': 'The main content of the comment',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'datetime',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '展示时间描述',
            'en-US': 'datetime',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '展示时间描述',
            'en-US': 'A datetime element containing the time to be displayed',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
        'zh-CN': '评论',
        'en-US': 'Comment',
      },
      screenshot: './screenshots/comment.webp',
      schema: {
        componentName: 'AComment',
        props: {
          author: '张三',
          content: '这是一条评论',
          datetime: '刚刚',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
