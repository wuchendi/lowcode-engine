import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (descriptions); see https://element-plus.org/zh-CN/component/descriptions.html
const meta = {
  componentName: 'ElDescriptions',
  title: {
    type: 'i18n',
    'zh-CN': '描述列表',
    'en-US': 'Descriptions',
  },
  description: {
    type: 'i18n',
    'zh-CN': '列表形式展示多个字段。',
    'en-US': 'Display multiple fields in list form.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/descriptions.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'border',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否带有边框',
            'en-US': 'With or without border',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否带有边框',
            'en-US': 'with or without border',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
            'zh-CN': '一行 Descriptions Item 的数量',
            'en-US': 'numbers of Descriptions Item in one line',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 3,
      },
      {
        name: 'direction',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '排列的方向',
            'en-US': 'Direction of list',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '排列的方向',
            'en-US': 'direction of list',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'vertical',
                value: 'vertical',
              },
              {
                title: 'horizontal',
                value: 'horizontal',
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
            'zh-CN': '列表的尺寸',
            'en-US': 'Size of list',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列表的尺寸',
            'en-US': 'size of list',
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
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标题文本',
            'en-US': 'Title text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题文本，显示在左上方',
            'en-US': 'title text, display on the top left',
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
            'zh-CN': '操作区文本',
            'en-US': 'Extra text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '操作区文本，显示在右上方',
            'en-US': 'extra text, display on the top right',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'labelWidth',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '每一列的标签宽度',
            'en-US': 'labelWidth',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '每一列的标签宽度',
            'en-US': 'label width of every column',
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
        componentName: 'ElDescriptions',
        props: {
          title: '描述列表',
        },
        children: [
          {
            componentName: 'ElDescriptionsItem',
            props: {
              label: '名称',
            },
            children: '内容',
          },
          {
            componentName: 'ElDescriptionsItem',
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
