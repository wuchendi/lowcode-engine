import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (flex); see https://ant.design/components/flex-cn
const meta = {
  componentName: 'Flex',
  title: '弹性布局',
  group: 'Ant Design 组件',
  category: '布局',
  docUrl: 'https://ant.design/components/flex-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'vertical',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'flex 主轴的方向是否垂直',
            'en-US': 'vertical',
          },
          tip: 'flex 主轴的方向是否垂直，使用 flex-direction: column',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'wrap',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '元素单行显示还是多行显示',
            'en-US': 'wrap',
          },
          tip: '设置元素单行显示还是多行显示',
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'justify',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '元素在主轴方向上的对齐方式',
            'en-US': 'justify',
          },
          tip: '设置元素在主轴方向上的对齐方式',
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'normal',
      },
      {
        name: 'align',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '元素在交叉轴方向上的对齐方式',
            'en-US': 'align',
          },
          tip: '设置元素在交叉轴方向上的对齐方式',
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'normal',
      },
      {
        name: 'flex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'flex CSS 简写属性',
            'en-US': 'flex',
          },
          tip: 'flex CSS 简写属性',
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'normal',
      },
      {
        name: 'gap',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '网格之间的间隙',
            'en-US': 'gap',
          },
          tip: '设置网格之间的间隙',
        },
        setter: [
          {
            componentName: 'RadioGroupSetter',
            props: {
              options: [
                {
                  title: 'small',
                  value: 'small',
                },
                {
                  title: 'medium',
                  value: 'medium',
                },
                {
                  title: 'large',
                  value: 'large',
                },
              ],
            },
          },
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'component',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义元素类型',
            'en-US': 'component',
          },
          tip: '自定义元素类型',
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
        defaultValue: 'div',
      },
      {
        name: 'orientation',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '主轴的方向类型',
            'en-US': 'orientation',
          },
          tip: '主轴的方向类型',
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
      title: '弹性布局',
      screenshot: './screenshots/flex.webp',
      schema: {
        componentName: 'Flex',
        props: {
          gap: 'small',
        },
        children: [
          {
            componentName: 'Button',
            props: {},
            children: '按钮一',
          },
          {
            componentName: 'Button',
            props: {},
            children: '按钮二',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
