import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (text-ellipsis); see https://vant-ui.github.io/vant/#/zh-CN/text-ellipsis
const meta = {
  componentName: 'VanTextEllipsis',
  title: {
    type: 'i18n',
    'zh-CN': '文本省略',
    'en-US': 'TextEllipsis',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '对长文本进行省略，支持展开/收起。请升级 vant 到 >= 4.1.0 版本来使用该组件。',
    'en-US':
      'Display ellipsis for long text and support for expanding or collapsing text. Please upgrade vant to >= v4.1.0 before using this component.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/text-ellipsis',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'rows',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '展示的行数',
            'en-US': 'Number of rows displayed',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '展示的行数',
            'en-US': 'Number of rows displayed',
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
        defaultValue: '1',
      },
      {
        name: 'content',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '需要展示的文本',
            'en-US': 'The text displayed',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '需要展示的文本',
            'en-US': 'The text displayed',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'expandText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '展开操作的文案',
            'en-US': 'Expand operation text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '展开操作的文案',
            'en-US': 'Expand operation text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'collapseText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '收起操作的文案',
            'en-US': 'Collapse operation text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '收起操作的文案',
            'en-US': 'Collapse operation text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'dots',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '省略号的文本内容',
            'en-US': 'Text content of ellipsis',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '省略号的文本内容',
            'en-US': 'Text content of ellipsis',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: '...',
      },
      {
        name: 'position',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '省略位置',
            'en-US': 'position',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '省略位置，可选值为 start middle',
            'en-US': 'Can be set to start middle',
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
                title: 'middle',
                value: 'middle',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'end',
      },
      {
        name: 'action',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义操作',
            'en-US': 'Custom action',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义操作',
            'en-US': 'Custom action',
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
          name: 'onClickAction',
          description: {
            type: 'i18n',
            'zh-CN': '点击展开/收起时触发',
            'en-US': 'Emitted when Expand/Collapse is clicked',
          },
          template:
            "onClickAction(extParams) {\n  // Emitted when Expand/Collapse is clicked\n  console.log('onClickAction', extParams)\n}",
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
        'zh-CN': '文本省略',
        'en-US': 'TextEllipsis',
      },
      screenshot: './screenshots/text-ellipsis.webp',
      schema: {
        componentName: 'VanTextEllipsis',
        props: {
          content:
            '这是一段很长的文本，超出一行的部分会省略，点击可以展开全部内容',
          expandText: '展开',
          collapseText: '收起',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
