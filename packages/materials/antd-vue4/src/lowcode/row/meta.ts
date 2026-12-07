import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (grid); see https://antdv.com/components/grid-cn
const meta = {
  componentName: 'ARow',
  title: {
    type: 'i18n',
    'zh-CN': '栅格 Row',
    'en-US': 'Grid Row',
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
  docUrl: 'https://antdv.com/components/grid-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'align',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '垂直对齐方式',
            'en-US': 'Vertical alignment',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '垂直对齐方式',
            'en-US': 'Vertical alignment',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'top',
                value: 'top',
              },
              {
                title: 'middle',
                value: 'middle',
              },
              {
                title: 'bottom',
                value: 'bottom',
              },
              {
                title: 'stretch',
                value: 'stretch',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'top',
      },
      {
        name: 'justify',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '水平排列方式',
            'en-US': 'Horizontal arrangement',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '水平排列方式',
            'en-US': 'Horizontal arrangement',
          },
        },
        setter: {
          componentName: 'SelectSetter',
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
              {
                title: 'space-evenly',
                value: 'space-evenly',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'start',
      },
      {
        name: 'gutter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '栅格间隔',
            'en-US': 'Spacing between grids',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '栅格间隔，可以写成像素值或支持响应式的对象写法来设置水平间隔 { xs: 8, sm: 16, md: 24}。或者使用数组形式同时设置 [水平间距, 垂直间距]（1.5.0 后支持）。',
            'en-US':
              'Spacing between grids, could be a number or a object like { xs: 8, sm: 16, md: 24}. or you can use array to make horizontal and vertical spacing work at the same time [horizontal, vertical] (supported after 1.5.0)',
          },
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'wrap',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否自动换行',
            'en-US': 'Auto wrap line',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否自动换行',
            'en-US': 'Auto wrap line',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
        'zh-CN': '栅格 Row',
        'en-US': 'Grid Row',
      },
      screenshot: './screenshots/row.webp',
      schema: {
        componentName: 'ARow',
        children: [
          {
            componentName: 'ACol',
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
            componentName: 'ACol',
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
