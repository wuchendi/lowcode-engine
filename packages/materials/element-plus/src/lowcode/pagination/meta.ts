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
            'zh-CN': 'size',
            'en-US': 'Pagination size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'pagination size',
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
            'zh-CN': 'background',
            'en-US': 'background',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether the buttons have a background color',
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
            'zh-CN': 'v-model:page-size',
            'en-US': 'v-model:page-size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'item count of each page',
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
            'zh-CN': 'defaultPageSize',
            'en-US': 'defaultPageSize',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'default initial value of page size, not setting is the same as setting 10',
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
            'zh-CN': 'total',
            'en-US': 'Total item count',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'total item count',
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
            'zh-CN': 'pageCount',
            'en-US': 'Total page count',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'total page count. Set either total or page-count and pages will be displayed; if you need page-sizes, total is required',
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
            'zh-CN': 'pagerCount',
            'en-US': 'Number of pagers',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'number of pagers. Pagination collapses when the total page count exceeds this value',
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
            'zh-CN': 'v-model:current-page',
            'en-US': 'Current page number',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'current page number',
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
            'zh-CN': 'defaultCurrentPage',
            'en-US': 'defaultCurrentPage',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'default initial value of current-page, not setting is the same as setting 1',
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
            'zh-CN': 'layout',
            'en-US': 'Layout of Pagination',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'layout of Pagination, elements separated with a comma',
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
            'zh-CN': 'pageSizes',
            'en-US': 'pageSizes',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'options of item count per page',
            'en-US': 'options of item count per page',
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
            'zh-CN': 'which element the size dropdown appends to',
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
            'zh-CN': "custom class name for the page size Select's dropdown",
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
            'zh-CN': "custom style for the page size Select's dropdown",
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
            'zh-CN': 'prevText',
            'en-US': 'prevText',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'text for the prev button',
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
            'zh-CN': 'prevIcon',
            'en-US': 'prevIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'icon for the prev button, has a lower priority than prev-text',
            'en-US':
              'icon for the prev button, has a lower priority than prev-text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'ArrowLeft',
      },
      {
        name: 'nextText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'nextText',
            'en-US': 'nextText',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'text for the next button',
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
            'zh-CN': 'nextIcon',
            'en-US': 'nextIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'icon for the next button, has a lower priority than next-text',
            'en-US':
              'icon for the next button, has a lower priority than next-text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'ArrowRight',
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'disabled',
            'en-US': 'Whether Pagination is disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether Pagination is disabled',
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
            'zh-CN':
              'whether Pagination select dropdown is teleported to the body',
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
            'zh-CN': 'hideOnSinglePage',
            'en-US': 'hideOnSinglePage',
          },
          tip: {
            type: 'i18n',
            'zh-CN': "whether to hide when there's only one page",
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
            'zh-CN': 'triggers when page-size changes',
            'en-US': 'triggers when page-size changes',
          },
          template:
            "onSizeChange(...args, extParams) {\n  // triggers when page-size changes\n  console.log('onSizeChange', ...args)\n}",
        },
        {
          name: 'onCurrentChange',
          description: {
            type: 'i18n',
            'zh-CN': 'triggers when current-page changes',
            'en-US': 'triggers when current-page changes',
          },
          template:
            "onCurrentChange(...args, extParams) {\n  // triggers when current-page changes\n  console.log('onCurrentChange', ...args)\n}",
        },
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': 'triggers when current-page or page-size changes',
            'en-US': 'triggers when current-page or page-size changes',
          },
          template:
            "onChange(...args, extParams) {\n  // triggers when current-page or page-size changes\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onPrevClick',
          description: {
            type: 'i18n',
            'zh-CN':
              'triggers when the prev button is clicked and current page changes',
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
            'zh-CN':
              'triggers when the next button is clicked and current page changes',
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
    component: {
      isContainer: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '分页',
        'en-US': 'Pagination',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'ElPagination',
        props: {},
        children: '分页',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
