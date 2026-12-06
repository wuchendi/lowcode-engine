import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (list); see https://antdv.com/components/list-cn
const meta = {
  componentName: 'AList',
  title: {
    type: 'i18n',
    'zh-CN': '列表',
    'en-US': 'List',
  },
  description: {
    type: 'i18n',
    'zh-CN': '通用列表。',
    'en-US': 'Simple List.',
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
  docUrl: 'https://antdv.com/components/list-cn',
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
            'en-US': 'Toggles rendering of the border around the list',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'dataSource',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列表数据源',
            'en-US': 'DataSource array for list',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列表数据源',
            'en-US': 'dataSource array for list',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'footer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列表底部',
            'en-US': 'List footer renderer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列表底部',
            'en-US': 'List footer renderer',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'grid',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列表栅格配置',
            'en-US': 'grid',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列表栅格配置',
            'en-US':
              'The grid type of list. You can set grid to something like {gutter: 16, column: 4}',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'header',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列表头部',
            'en-US': 'List header renderer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列表头部',
            'en-US': 'List header renderer',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'itemLayout',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'List.Item 布局',
            'en-US': 'The layout of list',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '设置 List.Item 布局, 设置成 vertical 则竖直样式显示, 默认横排',
            'en-US':
              'The layout of list, default is horizontal, If a vertical list is desired, set the itemLayout property to vertical',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当卡片内容还在加载中时',
            'en-US': 'loading',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当卡片内容还在加载中时，可以用 loading 展示一个占位',
            'en-US':
              'Shows a loading indicator while the contents of the list are being fetched',
          },
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'loadMore',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '加载更多',
            'en-US': 'loadMore',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '加载更多',
            'en-US': 'Shows a load more content',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'locale',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认文案设置',
            'en-US': 'locale',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认文案设置，目前包括空数据文案',
            'en-US': 'i18n text including empty text',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'pagination',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'pagination',
            'en-US': 'Pagination config',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '对应的 pagination 配置, 设置 false 不显示',
            'en-US': 'Pagination config, hide it by setting it to false',
          },
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'renderItem',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义Item函数',
            'en-US': 'Custom item renderer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义Item函数，也可使用 #renderItem="{item, index}"',
            'en-US': 'Custom item renderer, #renderItem="{item, index}"',
          },
        },
        setter: [
          {
            componentName: 'JsonSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'rowKey',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '各项 key 的取值',
            'en-US': "Item's unique key",
          },
          tip: {
            type: 'i18n',
            'zh-CN': '各项 key 的取值，可以是字符串或一个函数',
            'en-US':
              "Item's unique key, could be a string or function that returns a string",
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'list 的尺寸',
            'en-US': 'Size of list',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'list 的尺寸',
            'en-US': 'Size of list',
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
        name: 'split',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示分割线',
            'en-US': 'split',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示分割线',
            'en-US': 'Toggles rendering of the split under the list item',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
      noPlaceholder: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '列表',
        'en-US': 'List',
      },
      screenshot: './screenshots/list.webp',
      schema: {
        componentName: 'AList',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
