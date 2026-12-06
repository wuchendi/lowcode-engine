import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (tour); see https://antdv.com/components/tour-cn
const meta = {
  componentName: 'ATour',
  title: {
    type: 'i18n',
    'zh-CN': '漫游式引导',
    'en-US': 'Tour',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '用于分步引导用户了解产品功能的气泡组件。自 4.0.0 版本开始提供该组件。',
    'en-US':
      'A popup component for guiding users through a product. Available since 4.0.0.',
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
  docUrl: 'https://antdv.com/components/tour-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'arrow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示箭头',
            'en-US': 'arrow',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示箭头，包含是否指向元素中心的配置',
            'en-US':
              'Whether to show the arrow, including the configuration whether to point to the center of the element',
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
              'Position of the guide card relative to the target element',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'left',
                value: 'left',
              },
              {
                title: 'leftTop',
                value: 'leftTop',
              },
              {
                title: 'leftBottom',
                value: 'leftBottom',
              },
              {
                title: 'right',
                value: 'right',
              },
              {
                title: 'rightTop',
                value: 'rightTop',
              },
              {
                title: 'rightBottom',
                value: 'rightBottom',
              },
              {
                title: 'top',
                value: 'top',
              },
              {
                title: 'topLeft',
                value: 'topLeft',
              },
              {
                title: 'topRight',
                value: 'topRight',
              },
              {
                title: 'bottom',
                value: 'bottom',
              },
              {
                title: 'bottomLeft',
                value: 'bottomLeft',
              },
              {
                title: 'bottomRight',
                value: 'bottomRight',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'bottom',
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
              'Whether to enable masking, change mask style and fill color by pass custom props',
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
            'en-US': 'Type, affects the background color and text color',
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
        name: 'open',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '打开引导',
            'en-US': 'Open tour',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '打开引导',
            'en-US': 'Open tour',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'v-model:current',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前处于哪一步',
            'en-US': 'v-model:current',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前处于哪一步',
            'en-US': 'What is the current step',
          },
        },
        setter: 'NumberSetter',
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
              '是否支持当前元素滚动到视窗内，也可传入配置指定滚动视窗的相关参数',
            'en-US': 'support pass custom scrollIntoView options',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'indicatorsRender',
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
        defaultValue: 1001,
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
            'en-US': 'Callback function on shutdown',
          },
          template:
            "onClose(extParams) {\n  // Callback function on shutdown\n  console.log('onClose', extParams)\n}",
        },
        {
          name: 'onFinish',
          description: {
            type: 'i18n',
            'zh-CN': '引导完成时的回调',
            'en-US': 'Callback function on finished',
          },
          template:
            "onFinish(extParams) {\n  // Callback function on finished\n  console.log('onFinish', extParams)\n}",
        },
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '步骤改变时的回调，current 为当前前的步骤',
            'en-US':
              'Callback when the step changes. Current is the previous step',
          },
          template:
            "onChange(extParams) {\n  // Callback when the step changes. Current is the previous step\n  console.log('onChange', extParams)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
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
        componentName: 'ATour',
        props: {
          steps: [],
          open: false,
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
