import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (pagination); see https://vant-ui.github.io/vant/#/zh-CN/pagination
const meta = {
  componentName: 'VanPagination',
  title: {
    type: 'i18n',
    'zh-CN': '分页',
    'en-US': 'Pagination',
  },
  description: {
    type: 'i18n',
    'zh-CN': '数据量过多时，采用分页的形式将数据分隔，每次只加载一个页面。',
    'en-US':
      'When the amount of data is too much, use pagination to separate the data, and load only one page at a time.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '导航组件',
    'en-US': 'Navigation Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/pagination',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前页码',
            'en-US': 'Current page number',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前页码',
            'en-US': 'Current page number',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'mode',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '显示模式',
            'en-US': 'Mode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '显示模式，可选值为 simple',
            'en-US': 'Mode, can be set to simple multi',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'multi',
      },
      {
        name: 'prevText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '上一页按钮文字',
            'en-US': 'Previous text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '上一页按钮文字',
            'en-US': 'Previous text',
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
            'zh-CN': '下一页按钮文字',
            'en-US': 'Next text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下一页按钮文字',
            'en-US': 'Next text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'pageCount',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '总页数',
            'en-US': 'pageCount',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '总页数',
            'en-US':
              'The total number of pages, if not set, will be calculated based on total-items and items-per-page',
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
        name: 'totalItems',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '总记录数',
            'en-US': 'Total items',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '总记录数',
            'en-US': 'Total items',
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
        defaultValue: '0',
      },
      {
        name: 'itemsPerPage',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '每页记录数',
            'en-US': 'Item number per page',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '每页记录数',
            'en-US': 'Item number per page',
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
        defaultValue: '10',
      },
      {
        name: 'showPageSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '显示的页码个数',
            'en-US': 'showPageSize',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '显示的页码个数',
            'en-US': 'Count of page size to show',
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
        defaultValue: '5',
      },
      {
        name: 'forceEllipses',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示省略号',
            'en-US': 'Whether to show ellipses',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示省略号',
            'en-US': 'Whether to show ellipses',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'showPrevButton',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示上一页按钮',
            'en-US': 'showPrevButton',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示上一页按钮',
            'en-US': 'Whether to show prev button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'showNextButton',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示下一页按钮',
            'en-US': 'showNextButton',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示下一页按钮',
            'en-US': 'Whether to show next button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'page',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义页码',
            'en-US': 'Custom pagination item',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义页码',
            'en-US': 'Custom pagination item',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
      },
      {
        name: 'prev-text',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义上一页按钮文字',
            'en-US': 'Custom prev text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义上一页按钮文字',
            'en-US': 'Custom prev text',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
      },
      {
        name: 'next-text',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义下一页按钮文字',
            'en-US': 'Custom next text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义下一页按钮文字',
            'en-US': 'Custom next text',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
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
            'zh-CN': '页码改变时触发',
            'en-US': 'Emitted when current page changed',
          },
          template:
            "onChange(extParams) {\n  // Emitted when current page changed\n  console.log('onChange', extParams)\n}",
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
        componentName: 'VanPagination',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
