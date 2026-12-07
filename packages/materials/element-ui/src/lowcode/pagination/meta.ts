import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (pagination); see https://element.eleme.cn/#/zh-CN/component/pagination
const meta = {
  componentName: 'ElPagination',
  title: {
    type: 'i18n',
    'zh-CN': '分页',
    'en-US': 'Pagination',
  },
  description: {
    type: 'i18n',
    'zh-CN': '当数据量过多时，使用分页分解数据。',
    'en-US':
      'If you have too much data to display in one page, use pagination.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data',
  },
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/pagination',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'small',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否使用小型分页样式',
            'en-US': 'small',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否使用小型分页样式',
            'en-US': 'whether to use small pagination',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'background',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为分页按钮添加背景色',
            'en-US': 'background',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为分页按钮添加背景色',
            'en-US': 'whether the buttons have a background color',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'pageSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '每页显示条目个数',
            'en-US': 'pageSize',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '每页显示条目个数，支持 .sync 修饰符',
            'en-US': 'item count of each page, supports the .sync modifier',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 10,
      },
      {
        name: 'total',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '总条目数',
            'en-US': 'Total item count',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '总条目数',
            'en-US': 'total item count',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'pageCount',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '总页数',
            'en-US': 'Total page count',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '总页数，total 和 page-count 设置任意一个就可以达到显示页码的功能；如果要支持 page-sizes 的更改，则需要使用 total 属性',
            'en-US':
              'total page count. Set either total or page-count and pages will be displayed; if you need page-sizes, total is required',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'pagerCount',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '页码按钮的数量',
            'en-US': 'Number of pagers',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '页码按钮的数量，当总页数超过该值时会折叠',
            'en-US':
              'number of pagers. Pagination collapses when the total page count exceeds this value',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 7,
      },
      {
        name: 'currentPage',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前页数',
            'en-US': 'Current page number',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前页数，支持 .sync 修饰符',
            'en-US': 'current page number, supports the .sync modifier',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'layout',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '组件布局',
            'en-US': 'Layout of Pagination',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '组件布局，子组件名用逗号分隔',
            'en-US': 'layout of Pagination, elements separated with a comma',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'sizes',
                value: 'sizes',
              },
              {
                title: 'prev',
                value: 'prev',
              },
              {
                title: 'pager',
                value: 'pager',
              },
              {
                title: 'next',
                value: 'next',
              },
              {
                title: 'jumper',
                value: 'jumper',
              },
              {
                title: '->',
                value: '->',
              },
              {
                title: 'total',
                value: 'total',
              },
              {
                title: 'slot',
                value: 'slot',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'pageSizes',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '每页显示个数选择器的选项设置',
            'en-US': 'pageSizes',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '每页显示个数选择器的选项设置',
            'en-US': 'options of item count per page',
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
        name: 'popperClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popperClass',
            'en-US': 'popperClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '每页显示个数选择器的下拉框类名',
            'en-US': "custom class name for the page size Select's dropdown",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'prevText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '替代图标显示的上一页文字',
            'en-US': 'prevText',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '替代图标显示的上一页文字',
            'en-US': 'text for the prev button',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'nextText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '替代图标显示的下一页文字',
            'en-US': 'nextText',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '替代图标显示的下一页文字',
            'en-US': 'text for the next button',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'Whether Pagination is disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'whether Pagination is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'hideOnSinglePage',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '只有一页时是否隐藏',
            'en-US': 'hideOnSinglePage',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '只有一页时是否隐藏',
            'en-US': "whether to hide when there's only one page",
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onSize-change',
          description: {
            type: 'i18n',
            'zh-CN': 'pageSize 改变时会触发',
            'en-US': 'triggers when page-size changes',
          },
          template:
            "onSizeChange(extParams) {\n  // triggers when page-size changes\n  console.log('onSizeChange', extParams)\n}",
        },
        {
          name: 'onCurrent-change',
          description: {
            type: 'i18n',
            'zh-CN': 'currentPage 改变时会触发',
            'en-US': 'triggers when current-page changes',
          },
          template:
            "onCurrentChange(extParams) {\n  // triggers when current-page changes\n  console.log('onCurrentChange', extParams)\n}",
        },
        {
          name: 'onPrev-click',
          description: {
            type: 'i18n',
            'zh-CN': '用户点击上一页按钮改变当前页后触发',
            'en-US':
              'triggers when the prev button is clicked and current page changes',
          },
          template:
            "onPrevClick(extParams) {\n  // triggers when the prev button is clicked and current page changes\n  console.log('onPrevClick', extParams)\n}",
        },
        {
          name: 'onNext-click',
          description: {
            type: 'i18n',
            'zh-CN': '用户点击下一页按钮改变当前页后触发',
            'en-US':
              'triggers when the next button is clicked and current page changes',
          },
          template:
            "onNextClick(extParams) {\n  // triggers when the next button is clicked and current page changes\n  console.log('onNextClick', extParams)\n}",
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
        componentName: 'ElPagination',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
