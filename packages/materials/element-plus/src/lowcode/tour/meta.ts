import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (tour); see https://element-plus.org/zh-CN/component/tour.html
const meta = {
  componentName: 'ElTour',
  title: {
    type: 'i18n',
    'zh-CN': '漫游式引导',
    'en-US': 'Tour',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于分步引导用户了解产品功能的气泡组件。用来引导用户并介绍产品',
    'en-US':
      'A popup component for guiding users through a product. Use when you want to guide users through a product.',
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
        name: 'appendTo',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '挂载到哪个 DOM 元素',
            'en-US': 'appendTo',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '挂载到哪个 DOM 元素',
            'en-US': 'which element the TourContent appends to',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'body',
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
        defaultValue: true,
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
            'zh-CN': '是否启用遮罩',
            'en-US': 'Whether to enable masking',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否启用遮罩，通过自定义属性改变遮罩样式以及填充的颜色',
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
        defaultValue: true,
      },
      {
        name: 'gap',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '遮罩和目标之间的透明的间距',
            'en-US': 'gap',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '遮罩和目标之间的透明的间距',
            'en-US': 'transparent gap between mask and target',
          },
        },
        setter: 'JsonSetter',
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
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '打开引导',
            'en-US': 'Open tour',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '打开引导',
            'en-US': 'open tour',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'v-model:current',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前值',
            'en-US': 'v-model:current',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前值',
            'en-US': 'what is the current step',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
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
              '是否支持当前元素滚动到视窗内，也可传入配置指定滚动视窗的相关参数',
            'en-US': 'support pass custom scrollIntoView options',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'zIndex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Tour 的层级',
            'en-US': "Tour's zIndex",
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Tour 的层级',
            'en-US': "Tour's zIndex",
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 2001,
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
        defaultValue: true,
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
        name: 'closeOnPressEscape',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'closeOnPressEscape',
            'en-US': 'closeOnPressEscape',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否可以通过按下 ESC 关闭引导',
            'en-US': 'whether the Dialog can be closed by pressing ESC',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'targetAreaClickable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '启用蒙层时',
            'en-US': 'targetAreaClickable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '启用蒙层时，target 元素区域是否可以点击。',
            'en-US':
              'whether the target element can be clickable, when using mask',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'indicators',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义指示器',
            'en-US': 'Custom indicator',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义指示器',
            'en-US': 'custom indicator',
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
            "onClose(...args, extParams) {\n  // callback function on shutdown\n  console.log('onClose', ...args)\n}",
        },
        {
          name: 'onFinish',
          description: {
            type: 'i18n',
            'zh-CN': '引导完成时的回调',
            'en-US': 'callback function on finished',
          },
          template:
            "onFinish(...args, extParams) {\n  // callback function on finished\n  console.log('onFinish', ...args)\n}",
        },
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '步骤改变时的回调',
            'en-US': 'callback when the step changes',
          },
          template:
            "onChange(...args, extParams) {\n  // callback when the step changes\n  console.log('onChange', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
      isModal: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '漫游式引导',
        'en-US': 'Tour',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'ElTour',
        props: {
          steps: [],
          open: false,
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
