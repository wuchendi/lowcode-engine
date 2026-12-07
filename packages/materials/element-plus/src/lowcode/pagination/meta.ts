import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (pagination); see https://element-plus.org/zh-CN/component/pagination.html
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
  docUrl: 'https://element-plus.org/zh-CN/component/pagination.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '分页大小',
            'en-US': 'Pagination size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '分页大小',
            'en-US': 'pagination size',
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
                title: 'default',
                value: 'default',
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
        name: 'v-model:page-size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '每页显示条目个数',
            'en-US': 'v-model:page-size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '每页显示条目个数',
            'en-US': 'item count of each page',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'defaultPageSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '每页默认的条目个数',
            'en-US': 'defaultPageSize',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '每页默认的条目个数，不设置时默认为10',
            'en-US':
              'default initial value of page size, not setting is the same as setting 10',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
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
              '总页数， total 和 page-count 设置任意一个就可以达到显示页码的功能；如果要支持 page-sizes 的更改，则需要使用 total 属性',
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
            'zh-CN': '最大页码按钮数',
            'en-US': 'Number of pagers',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '设置最大页码按钮数。页码按钮的数量，当总页数超过该值时会折叠',
            'en-US':
              'number of pagers. Pagination collapses when the total page count exceeds this value',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 7,
      },
      {
        name: 'v-model:current-page',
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
        name: 'defaultCurrentPage',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前页数的默认初始值',
            'en-US': 'defaultCurrentPage',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前页数的默认初始值，不设置时默认为 1',
            'en-US':
              'default initial value of current-page, not setting is the same as setting 1',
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
        setter: 'StringSetter',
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
        name: 'appendSizeTo',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'appendSizeTo',
            'en-US': 'appendSizeTo',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉框挂载到哪个 DOM 元素',
            'en-US': 'which element the size dropdown appends to',
          },
        },
        setter: 'StringSetter',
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
        name: 'popperStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popperStyle',
            'en-US': 'popperStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '每页显示个数选择器的下拉框样式',
            'en-US': "custom style for the page size Select's dropdown",
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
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
        name: 'prevIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '上一页的图标',
            'en-US': 'prevIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '上一页的图标， 比 prev-text 优先级更高',
            'en-US':
              'icon for the prev button, has a lower priority than prev-text',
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
        name: 'nextIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下一页的图标',
            'en-US': 'nextIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下一页的图标， 比 next-text 优先级更低',
            'en-US':
              'icon for the next button, has a lower priority than next-text',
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
            'zh-CN': '是否禁用分页',
            'en-US': 'Whether Pagination is disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用分页',
            'en-US': 'whether Pagination is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'teleported',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'teleported',
            'en-US': 'teleported',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否将下拉菜单teleport至 body',
            'en-US':
              'whether Pagination select dropdown is teleported to the body',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
        defaultValue: false,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onSizeChange',
          description: {
            type: 'i18n',
            'zh-CN': 'page-size 改变时触发',
            'en-US': 'triggers when page-size changes',
          },
          template:
            "onSizeChange(...args, extParams) {\n  // triggers when page-size changes\n  console.log('onSizeChange', ...args)\n}",
        },
        {
          name: 'onCurrentChange',
          description: {
            type: 'i18n',
            'zh-CN': 'current-page 改变时触发',
            'en-US': 'triggers when current-page changes',
          },
          template:
            "onCurrentChange(...args, extParams) {\n  // triggers when current-page changes\n  console.log('onCurrentChange', ...args)\n}",
        },
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': 'current-page 或 page-size 更改时触发',
            'en-US': 'triggers when current-page or page-size changes',
          },
          template:
            "onChange(...args, extParams) {\n  // triggers when current-page or page-size changes\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onPrevClick',
          description: {
            type: 'i18n',
            'zh-CN': '用户点击上一页按钮改变当前页时触发',
            'en-US':
              'triggers when the prev button is clicked and current page changes',
          },
          template:
            "onPrevClick(...args, extParams) {\n  // triggers when the prev button is clicked and current page changes\n  console.log('onPrevClick', ...args)\n}",
        },
        {
          name: 'onNextClick',
          description: {
            type: 'i18n',
            'zh-CN': '用户点击下一页按钮改变当前页时触发',
            'en-US':
              'triggers when the next button is clicked and current page changes',
          },
          template:
            "onNextClick(...args, extParams) {\n  // triggers when the next button is clicked and current page changes\n  console.log('onNextClick', ...args)\n}",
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
        props: {
          total: 50,
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
