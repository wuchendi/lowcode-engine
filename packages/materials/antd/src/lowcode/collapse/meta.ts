import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (collapse); see https://ant.design/components/collapse-cn
const meta = {
  componentName: 'Collapse',
  title: '折叠面板',
  group: 'Ant Design 组件',
  category: '数据展示',
  docUrl: 'https://ant.design/components/collapse-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'accordion',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '手风琴模式',
            'en-US': 'accordion',
          },
          tip: '手风琴模式',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'activeKey',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'activeKey',
            'en-US': 'activeKey',
          },
          tip: '当前激活 tab 面板的 key',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'bordered',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '带边框风格的折叠面板',
            'en-US': 'bordered',
          },
          tip: '带边框风格的折叠面板',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'collapsible',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'collapsible',
            'en-US': 'collapsible',
          },
          tip: '所有子面板是否可折叠或指定可折叠触发区域',
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'header',
                value: 'header',
              },
              {
                title: 'icon',
                value: 'icon',
              },
              {
                title: 'disabled',
                value: 'disabled',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'defaultActiveKey',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '初始化选中面板的 key',
            'en-US': 'defaultActiveKey',
          },
          tip: '初始化选中面板的 key',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'destroyOnHidden',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '销毁折叠隐藏的面板',
            'en-US': 'destroyOnHidden',
          },
          tip: '销毁折叠隐藏的面板',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'expandIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义切换图标',
            'en-US': 'expandIcon',
          },
          tip: '自定义切换图标',
        },
        setter: [
          {
            componentName: 'FunctionSetter',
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
        name: 'expandIconPlacement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标位置',
            'en-US': 'expandIconPlacement',
          },
          tip: '设置图标位置',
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
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'start',
      },
      {
        name: 'ghost',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '使折叠面板透明且无边框',
            'en-US': 'ghost',
          },
          tip: '使折叠面板透明且无边框',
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
            'zh-CN': '折叠面板大小',
            'en-US': 'size',
          },
          tip: '设置折叠面板大小',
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
        defaultValue: 'medium',
      },
      {
        name: 'items',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '折叠项目内容',
            'en-US': 'items',
          },
          tip: '折叠项目内容',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onChange',
          description: '切换面板的回调',
          template:
            "onChange(...args) {\n  // 切换面板的回调\n  console.log('onChange', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '折叠面板',
      screenshot: './screenshots/collapse.webp',
      schema: {
        componentName: 'Collapse',
        props: {
          items: [
            {
              key: '1',
              label: '面板一',
              children: '内容一',
            },
            {
              key: '2',
              label: '面板二',
              children: '内容二',
            },
          ],
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
