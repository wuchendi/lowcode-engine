import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (pagination); see https://ant.design/components/pagination-cn
const meta = {
  componentName: 'Pagination',
  title: '分页',
  group: 'Ant Design 组件',
  category: '导航',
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
            'en-US': 'align',
          },
          tip: '对齐方式',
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
            'en-US': 'components',
          },
          tip: '自定义内部组件',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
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
        name: 'current',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前页数',
            'en-US': 'current',
          },
          tip: '当前页数',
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
            'en-US': 'defaultCurrent',
          },
          tip: '默认的当前页数',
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
          tip: '默认的每页条数',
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
            'en-US': 'disabled',
          },
          tip: '禁用分页',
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
          tip: '只有一页时是否隐藏分页器',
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
            'en-US': 'itemRender',
          },
          tip: '用于自定义页码的结构，可用于优化 SEO',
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
          tip: '每页条数',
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
          tip: '指定每页可以显示多少条',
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
      },
      {
        name: 'responsive',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当 size 未指定时',
            'en-US': 'responsive',
          },
          tip: '当 size 未指定时，根据屏幕宽度自动调整尺寸',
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
            'en-US': 'showLessItems',
          },
          tip: '是否显示较少页面内容',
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
          tip: '是否可以快速跳转至某页',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'JsonSetter',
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
          tip: '是否展示 pageSize 切换器',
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
            'en-US': 'showTitle',
          },
          tip: '是否显示原生 tooltip 页码提示',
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
          tip: '用于显示数据总量和当前数据顺序',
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
          tip: '当添加该属性时，显示为简单分页',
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
            'en-US': 'size',
          },
          tip: '组件尺寸',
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
          tip: '数据总数',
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
          tip: '当 total 大于该值时，showSizeChanger 默认为 true',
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
          description:
            '页码或 pageSize 改变的回调。当 pageSize 改变时，第三个参数 info.recommendPage 会提供基于新页面大小的推荐页码，帮助保留用户当前的数据位置',
          template:
            "onChange(...args) {\n  // 页码或 pageSize 改变的回调。当 pageSize 改变时，第三个参数 info.recommendPage 会提供基于新页面大小的推荐页码，帮助保留用户当前的数据位置\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onShowSizeChange',
          description: 'pageSize 变化的回调',
          template:
            "onShowSizeChange(...args) {\n  // pageSize 变化的回调\n  console.log('onShowSizeChange', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '分页',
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
