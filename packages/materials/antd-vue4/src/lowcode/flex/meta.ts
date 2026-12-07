import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (flex); see https://antdv.com/components/flex-cn
const meta = {
  componentName: 'AFlex',
  title: {
    type: 'i18n',
    'zh-CN': '弹性布局',
    'en-US': 'Flex',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '布局',
    'en-US': 'Layout',
  },
  docUrl: 'https://antdv.com/components/flex-cn',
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
          tip: {
            type: 'i18n',
            'zh-CN': 'flex 主轴的方向是否垂直，使用 flex-direction: column',
            'en-US':
              'Is direction of the flex vertical, use flex-direction: column',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '设置元素单行显示还是多行显示',
            'en-US':
              'Set whether the element is displayed in a single line or in multiple lines',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'nowrap',
      },
      {
        name: 'justify',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '元素在主轴方向上的对齐方式',
            'en-US': 'justify',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置元素在主轴方向上的对齐方式',
            'en-US':
              'Sets the alignment of elements in the direction of the main axis',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '设置元素在交叉轴方向上的对齐方式',
            'en-US':
              'Sets the alignment of elements in the direction of the cross axis',
          },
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
            'en-US': 'Flex CSS shorthand properties',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'flex CSS 简写属性',
            'en-US': 'flex CSS shorthand properties',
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
        defaultValue: 'normal',
      },
      {
        name: 'gap',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '网格之间的间隙',
            'en-US': 'The gap between grids',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置网格之间的间隙',
            'en-US': 'Sets the gap between grids',
          },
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
                  title: 'middle',
                  value: 'middle',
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
            'en-US': 'Custom element type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义元素类型',
            'en-US': 'custom element type',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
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
        'zh-CN': '弹性布局',
        'en-US': 'Flex',
      },
      screenshot: './screenshots/flex.webp',
      schema: {
        componentName: 'AFlex',
        props: {
          gap: 'small',
        },
        children: [
          {
            componentName: 'AButton',
            props: {},
            children: '按钮一',
          },
          {
            componentName: 'AButton',
            props: {},
            children: '按钮二',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
