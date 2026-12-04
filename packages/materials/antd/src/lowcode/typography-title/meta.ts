import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (typography); see https://ant.design/components/typography-cn
const meta = {
  componentName: 'Typography.Title',
  title: '排版 Title',
  group: 'Ant Design 组件',
  category: '通用',
  docUrl: 'https://ant.design/components/typography-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'actions',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '配置操作栏',
            'en-US': 'actions',
          },
          tip: '配置操作栏',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'code',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '添加代码样式',
            'en-US': 'code',
          },
          tip: '添加代码样式',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'copyable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否可拷贝',
            'en-US': 'copyable',
          },
          tip: '是否可拷贝，为对象时可进行各种自定义',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'delete',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '添加删除线样式',
            'en-US': 'delete',
          },
          tip: '添加删除线样式',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁用文本',
            'en-US': 'disabled',
          },
          tip: '禁用文本',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'editable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否可编辑',
            'en-US': 'editable',
          },
          tip: '是否可编辑，为对象时可对编辑进行控制',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'ellipsis',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自动溢出省略',
            'en-US': 'ellipsis',
          },
          tip: '自动溢出省略，为对象时可设置省略行数、是否可展开、添加后缀等',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'italic',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否斜体',
            'en-US': 'italic',
          },
          tip: '是否斜体',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'level',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '重要程度',
            'en-US': 'level',
          },
          tip: '重要程度，相当于 h1、h2、h3、h4、h5',
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 1,
      },
      {
        name: 'mark',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '添加标记样式',
            'en-US': 'mark',
          },
          tip: '添加标记样式',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'shimmer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '展示闪烁文字效果',
            'en-US': 'shimmer',
          },
          tip: '展示闪烁文字效果，为对象时可进行配置',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文本类型',
            'en-US': 'type',
          },
          tip: '文本类型',
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'secondary',
                value: 'secondary',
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
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'underline',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '添加下划线样式',
            'en-US': 'underline',
          },
          tip: '添加下划线样式',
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
          description: '点击 Title 时的回调',
          template:
            "onClick(...args) {\n  // 点击 Title 时的回调\n  console.log('onClick', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '排版 Title',
      screenshot: './screenshots/typography-title.webp',
      schema: {
        componentName: 'Typography.Title',
        props: {
          level: 4,
        },
        children: '标题',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
