import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (descriptions); see https://antdv.com/components/descriptions-cn
const meta = {
  componentName: 'ADescriptions',
  title: {
    type: 'i18n',
    'zh-CN': '描述列表',
    'en-US': 'Descriptions',
  },
  description: {
    type: 'i18n',
    'zh-CN': '成组展示多个只读字段。',
    'en-US': 'Display multiple read-only fields in groups.',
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
  docUrl: 'https://antdv.com/components/descriptions-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'bordered',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示边框',
            'en-US': 'bordered',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示边框',
            'en-US': 'whether to display the border',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'colon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'colon',
            'en-US': 'colon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '配置 Descriptions.Item 的 colon 的默认值',
            'en-US': 'change default props colon value of Descriptions.Item',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'column',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'column',
            'en-US': 'column',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '一行的 DescriptionItems 数量，可以写成像素值或支持响应式的对象写法 { xs: 8, sm: 16, md: 24}',
            'en-US':
              'the number of DescriptionItems in a row,could be a number or a object like { xs: 8, sm: 16, md: 24},(Only set bordered={true} to take effect)',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 3,
      },
      {
        name: 'contentStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义内容样式',
            'en-US': 'Customize content style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义内容样式',
            'en-US': 'Customize content style',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'extra',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '描述列表的操作区域',
            'en-US': 'extra',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '描述列表的操作区域，显示在右上方',
            'en-US':
              'The action area of the description list, placed at the top-right',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'labelStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义标签样式',
            'en-US': 'Customize label style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义标签样式',
            'en-US': 'Customize label style',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'layout',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '描述布局',
            'en-US': 'Define description layout',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '描述布局',
            'en-US': 'Define description layout',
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
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列表的大小',
            'en-US': 'size',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '设置列表的大小。可以设置为 middle 、small, 或不填（只有设置 bordered={true} 生效）',
            'en-US':
              'set the size of the list. Can be set to middle,small, or not filled',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'default',
                value: 'default',
              },
              {
                title: 'middle',
                value: 'middle',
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
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '描述列表的标题',
            'en-US': 'title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '描述列表的标题，显示在最顶部',
            'en-US': 'The title of the description list, placed at the top',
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
        'zh-CN': '描述列表',
        'en-US': 'Descriptions',
      },
      screenshot: './screenshots/descriptions.webp',
      schema: {
        componentName: 'ADescriptions',
        props: {
          title: '描述列表',
        },
        children: [
          {
            componentName: 'ADescriptionsItem',
            props: {
              label: '名称',
            },
            children: '内容',
          },
          {
            componentName: 'ADescriptionsItem',
            props: {
              label: '状态',
            },
            children: '正常',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
