import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (tour); see https://element-plus.org/zh-CN/component/tour.html
const meta = {
  componentName: 'ElTourStep',
  title: {
    type: 'i18n',
    'zh-CN': '漫游式引导 TourStep',
    'en-US': 'Tour TourStep',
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
  docUrl: 'https://element-plus.org/zh-CN/component/tour.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'target',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '获取引导卡片指向的元素',
            'en-US': 'target',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '获取引导卡片指向的元素，为空时居中于屏幕。自2.5.2以来支持字符串和函数类型。字符串类型是文档.querySelector的选择器。',
            'en-US':
              'get the element the guide card points to. Empty makes it show in center of screen. the string and Function types are supported since ^(2.5.2). the string type is selectors of document.querySelector.',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'showArrow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示箭头',
            'en-US': 'showArrow',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示箭头',
            'en-US': 'whether to show the arrow',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'title',
            'en-US': 'Title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'title',
            'en-US': 'title',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'description',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'description',
            'en-US': 'Description',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'description',
            'en-US': 'description',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'placement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '引导卡片相对于目标元素的位置',
            'en-US': 'placement',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '引导卡片相对于目标元素的位置',
            'en-US':
              'position of the guide card relative to the target element',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'top',
                value: 'top',
              },
              {
                title: 'top-start',
                value: 'top-start',
              },
              {
                title: 'top-end',
                value: 'top-end',
              },
              {
                title: 'bottom',
                value: 'bottom',
              },
              {
                title: 'bottom-start',
                value: 'bottom-start',
              },
              {
                title: 'bottom-end',
                value: 'bottom-end',
              },
              {
                title: 'left',
                value: 'left',
              },
              {
                title: 'left-start',
                value: 'left-start',
              },
              {
                title: 'left-end',
                value: 'left-end',
              },
              {
                title: 'right',
                value: 'right',
              },
              {
                title: 'right-start',
                value: 'right-start',
              },
              {
                title: 'right-end',
                value: 'right-end',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'bottom',
      },
      {
        name: 'contentStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '为content自定义样式',
            'en-US': 'Custom style for content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '为content自定义样式',
            'en-US': 'custom style for content',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'mask',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否启用蒙层',
            'en-US': 'Whether to enable masking',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否启用蒙层，也可传入配置改变蒙层样式和填充色',
            'en-US':
              'whether to enable masking, change mask style and fill color by pass custom props',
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
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '类型',
            'en-US': 'Type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '类型，影响底色与文字颜色',
            'en-US': 'type, affects the background color and text color',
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
                title: 'primary',
                value: 'primary',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'default',
      },
      {
        name: 'nextButtonProps',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '“下一步”按钮的属性',
            'en-US': 'nextButtonProps',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '“下一步”按钮的属性',
            'en-US': 'properties of the Next button',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'prevButtonProps',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '“上一步”按钮的属性',
            'en-US': 'prevButtonProps',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '“上一步”按钮的属性',
            'en-US': 'properties of the previous button',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'scrollIntoViewOptions',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否支持当前元素滚动到视窗内',
            'en-US': 'scrollIntoViewOptions',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否支持当前元素滚动到视窗内，也可传入配置指定滚动视窗的相关参数，默认跟随 Tour 的 scrollIntoViewOptions 属性',
            'en-US':
              'support pass custom scrollIntoView options, the default follows the scrollIntoViewOptions property of Tour',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'showClose',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示关闭按钮',
            'en-US': 'showClose',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示关闭按钮',
            'en-US': 'whether to show a close button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'closeIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义关闭图标',
            'en-US': 'Custom close icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义关闭图标，默认Close',
            'en-US': 'custom close icon, default is Close',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'header',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义 header 内容',
            'en-US': 'Custom header content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 header 内容',
            'en-US': 'custom header content',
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
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': '关闭引导时的回调函数',
            'en-US': 'callback function on shutdown',
          },
          template:
            "onClose(extParams) {\n  // callback function on shutdown\n  console.log('onClose', extParams)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
      noPlaceholder: true,
      nestingRule: {
        parentWhitelist: ['ElTour'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '漫游式引导 TourStep',
        'en-US': 'Tour TourStep',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'ElTourStep',
        props: {},
        children: '漫游式引导',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
