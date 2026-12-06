import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (col); see https://vant-ui.github.io/vant/v2/#/zh-CN/col
const meta = {
  componentName: 'VanRow',
  title: {
    type: 'i18n',
    'zh-CN': '布局 Row',
    'en-US': 'Layout Row',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '基础组件',
    'en-US': 'Basic Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/v2/#/zh-CN/col',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '布局方式',
            'en-US': 'Layout type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '布局方式，可选值为flex',
            'en-US': 'Layout type, can be set to flex',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'gutter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列元素之间的间距',
            'en-US': 'Grid spacing（px）',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列元素之间的间距（单位为 px）',
            'en-US': 'Grid spacing（px）',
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
      {
        name: 'tag',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义元素标签',
            'en-US': 'Custom element tag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义元素标签',
            'en-US': 'Custom element tag',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'div',
      },
      {
        name: 'justify',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Flex 主轴对齐方式',
            'en-US': 'justify',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'Flex 主轴对齐方式，可选值为 end center  space-around space-between',
            'en-US':
              'Flex main axis，can be set to end/center/space-around/space-between',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'end',
                value: 'end',
              },
              {
                title: 'center',
                value: 'center',
              },
              {
                title: 'space-around',
                value: 'space-around',
              },
              {
                title: 'space-between',
                value: 'space-between',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'start',
      },
      {
        name: 'align',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Flex 交叉轴对齐方式',
            'en-US': 'Flex cross axis',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Flex 交叉轴对齐方式，可选值为 center bottom',
            'en-US': 'Flex cross axis, be set to center/bottom',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'center',
                value: 'center',
              },
              {
                title: 'bottom',
                value: 'bottom',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'top',
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onClick',
          description: {
            type: 'i18n',
            'zh-CN': '点击时触发',
            'en-US': 'Emitted when the row is clicked',
          },
          template:
            "onClick(extParams) {\n  // Emitted when the row is clicked\n  console.log('onClick', extParams)\n}",
        },
      ],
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
        'zh-CN': '布局 Row',
        'en-US': 'Layout Row',
      },
      screenshot: './screenshots/row.webp',
      schema: {
        componentName: 'VanRow',
        children: [
          {
            componentName: 'VanCol',
            props: {
              span: 12,
            },
            children: [
              {
                componentName: 'div',
                props: {},
                children: 'col-12',
              },
            ],
          },
          {
            componentName: 'VanCol',
            props: {
              span: 12,
            },
            children: [
              {
                componentName: 'div',
                props: {},
                children: 'col-12',
              },
            ],
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
