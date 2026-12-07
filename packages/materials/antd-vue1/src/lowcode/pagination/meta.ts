import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (pagination); see https://1x.antdv.com/components/pagination-cn/
const meta = {
  componentName: 'APagination',
  title: {
    type: 'i18n',
    'zh-CN': '分页',
    'en-US': 'Pagination',
  },
  description: {
    type: 'i18n',
    'zh-CN': '采用分页的形式分隔长列表，每次只加载一个页面。',
    'en-US':
      'A long list can be divided into several pages by ‘Pagination’, and only one page will be loaded at a time.',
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
  docUrl: 'https://1x.antdv.com/components/pagination-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前页数',
            'en-US': 'Current page number',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前页数',
            'en-US': 'current page number',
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
            'en-US': 'default initial page number',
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
            'en-US': 'default number of data items per page',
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
            'en-US': 'To customize item innerHTML',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '用于自定义页码的结构，可用于优化 SEO',
            'en-US': 'to customize item innerHTML',
          },
        },
        setter: 'FunctionSetter',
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
            'en-US': 'number of data items per page',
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
            'en-US': 'specify the sizeChanger options',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'StringSetter',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'showLessItems',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'showLessItems',
            'en-US': 'Show less page items',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'show less page items',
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
            'en-US': 'determine whether you can jump to pages directly',
          },
        },
        setter: 'BoolSetter',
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
            'zh-CN': '是否可以改变 pageSize',
            'en-US': 'determine whether pageSize can be changed',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
            'en-US': 'to display the total number and range',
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
            'en-US': 'whether to use simple mode',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当为「small」时',
            'en-US': 'size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当为「small」时，是小尺寸分页',
            'en-US': 'specify the size of Pagination, can be set to small',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
            'en-US': 'total number of data items',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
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
            'zh-CN': '页码改变的回调，参数是改变后的页码及每页条数',
            'en-US':
              'a callback function, executed when the page number is changed, and it takes the resulting page number and pageSize as its arguments',
          },
          template:
            "onChange(extParams) {\n  // a callback function, executed when the page number is changed, and it takes the resulting page number and pageSize as its arguments\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onShowSizeChange',
          description: {
            type: 'i18n',
            'zh-CN': 'pageSize 变化的回调',
            'en-US': 'a callback function, executed when pageSize is changed',
          },
          template:
            "onShowSizeChange(extParams) {\n  // a callback function, executed when pageSize is changed\n  console.log('onShowSizeChange', extParams)\n}",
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
        componentName: 'APagination',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
