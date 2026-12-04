import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (descriptions); see https://ant.design/components/descriptions-cn
const meta = {
  componentName: 'Descriptions',
  title: '描述列表',
  group: 'Ant Design 组件',
  category: '数据展示',
  docUrl: 'https://ant.design/components/descriptions-cn',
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
          tip: '是否展示边框',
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
          tip: '配置 Descriptions.Item 的 colon 的默认值。表示是否显示 label 后面的冒号',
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
          tip: '一行的 DescriptionItems 数量，可以写成数字或支持响应式的对象写法 { xs: 8, sm: 16, md: 24}',
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 3,
      },
      {
        name: 'extra',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '描述列表的操作区域',
            'en-US': 'extra',
          },
          tip: '描述列表的操作区域，显示在右上方',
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
        name: 'items',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '描述列表项内容',
            'en-US': 'items',
          },
          tip: '描述列表项内容',
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'layout',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '描述布局',
            'en-US': 'layout',
          },
          tip: '描述布局',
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
          tip: '设置列表的大小。可以设置为 medium 、small, 或不填',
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
              {
                title: 'small',
                value: 'small',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'large',
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '描述列表的标题',
            'en-US': 'title',
          },
          tip: '描述列表的标题，显示在最顶部',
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
      title: '描述列表',
      screenshot: './screenshots/descriptions.webp',
      schema: {
        componentName: 'Descriptions',
        props: {
          title: '描述列表',
          items: [
            {
              key: '1',
              label: '名称',
              children: '内容',
            },
            {
              key: '2',
              label: '状态',
              children: '正常',
            },
          ],
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
