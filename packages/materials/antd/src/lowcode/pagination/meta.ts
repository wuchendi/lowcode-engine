import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (pagination); see https://ant.design/components/pagination-cn
const meta = {
  componentName: 'Pagination',
  title: {
    type: 'i18n',
    'zh-CN': '分页',
    'en-US': 'Pagination',
  },
  description: {
    type: 'i18n',
    'zh-CN': '分页器用于分隔长列表，每次只加载一个页面。',
    'en-US':
      'A long list can be divided into several pages, and only one page will be loaded at a time.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '导航',
    'en-US': 'Navigation',
  },
  docUrl: 'https://ant.design/components/pagination-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'align',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '对齐方式',
            'en-US': 'Align',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '对齐方式',
            'en-US': 'Align',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'components',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义内部组件',
            'en-US': 'Customize internal components',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义内部组件',
            'en-US': 'Customize internal components',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'current',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前页数',
            'en-US': 'Current page number',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前页数',
            'en-US': 'Current page number',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'defaultCurrent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认的当前页数',
            'en-US': 'Default initial page number',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认的当前页数',
            'en-US': 'Default initial page number',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 1,
      },
      {
        name: 'defaultPageSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认的每页条数',
            'en-US': 'defaultPageSize',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认的每页条数',
            'en-US': 'Default number of data items per page',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 10,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁用分页',
            'en-US': 'Disable pagination',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁用分页',
            'en-US': 'Disable pagination',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'hideOnSinglePage',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '只有一页时是否隐藏分页器',
            'en-US': 'hideOnSinglePage',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '只有一页时是否隐藏分页器',
            'en-US': 'Whether to hide pager on single page',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'itemRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '用于自定义页码的结构',
            'en-US': "To customize item's innerHTML",
          },
          tip: {
            type: 'i18n',
            'zh-CN': '用于自定义页码的结构，可用于优化 SEO',
            'en-US': "To customize item's innerHTML",
          },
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
        name: 'pageSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '每页条数',
            'en-US': 'pageSize',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '每页条数',
            'en-US': 'Number of data items per page',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'pageSizeOptions',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定每页可以显示多少条',
            'en-US': 'pageSizeOptions',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定每页可以显示多少条',
            'en-US': 'Specify the sizeChanger options',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'NumberSetter',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'responsive',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当 size 未指定时',
            'en-US': 'responsive',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当 size 未指定时，根据屏幕宽度自动调整尺寸',
            'en-US':
              'If size is not specified, Pagination would resize according to the width of the window',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'showLessItems',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示较少页面内容',
            'en-US': 'Show less page items',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示较少页面内容',
            'en-US': 'Show less page items',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'showQuickJumper',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否可以快速跳转至某页',
            'en-US': 'showQuickJumper',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否可以快速跳转至某页',
            'en-US': 'Determine whether you can jump to pages directly',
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
        name: 'showSizeChanger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'showSizeChanger',
            'en-US': 'showSizeChanger',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示 pageSize 切换器',
            'en-US': 'Determine whether to show pageSize select',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'showTitle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'showTitle',
            'en-US': "Show page item's title",
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示原生 tooltip 页码提示',
            'en-US': "Show page item's title",
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'showTotal',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'showTotal',
            'en-US': 'showTotal',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '用于显示数据总量和当前数据顺序',
            'en-US': 'To display the total number and range',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'simple',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当添加该属性时',
            'en-US': 'simple',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当添加该属性时，显示为简单分页',
            'en-US': 'Whether to use simple mode',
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
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '组件尺寸',
            'en-US': 'Component size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '组件尺寸',
            'en-US': 'Component size',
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
        name: 'total',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数据总数',
            'en-US': 'total',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '数据总数',
            'en-US': 'Total number of data items',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'totalBoundaryShowSizeChanger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当 total 大于该值时',
            'en-US': 'totalBoundaryShowSizeChanger',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当 total 大于该值时，showSizeChanger 默认为 true',
            'en-US': 'When total larger than it, showSizeChanger will be true',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 50,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN':
              '页码或 pageSize 改变的回调。当 pageSize 改变时，第三个参数 info.recommendPage 会提供基于新页面大小的推荐页码，帮助保留用户当前的数据位置',
            'en-US':
              "Called when the page number or pageSize is changed. When pageSize changes, the third parameter info.recommendPage provides a recommended page number based on the new page size to help preserve the user's data position",
          },
          template:
            "onChange(...args) {\n  // Called when the page number or pageSize is changed. When pageSize changes, the third parameter info.recommendPage provides a recommended page number based on the new page size to help preserve the user's data position\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onShowSizeChange',
          description: {
            type: 'i18n',
            'zh-CN': 'pageSize 变化的回调',
            'en-US': 'Called when pageSize is changed',
          },
          template:
            "onShowSizeChange(...args) {\n  // Called when pageSize is changed\n  console.log('onShowSizeChange', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '分页',
        'en-US': 'Pagination',
      },
      screenshot: './screenshots/pagination.webp',
      schema: {
        componentName: 'Pagination',
        props: {
          total: 50,
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
