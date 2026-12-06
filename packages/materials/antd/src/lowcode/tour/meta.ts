import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (tour); see https://ant.design/components/tour-cn
const meta = {
  componentName: 'Tour',
  title: {
    type: 'i18n',
    'zh-CN': '漫游式引导',
    'en-US': 'Tour',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于分步引导用户了解产品功能的气泡组件。',
    'en-US': 'A popup component for guiding users through a product.',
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
  docUrl: 'https://ant.design/components/tour-cn',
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
        name: 'closeIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义关闭按钮',
            'en-US': 'Customize close icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义关闭按钮',
            'en-US': 'Customize close icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd',
              component: 'Icon',
              nameProp: 'type',
            },
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'disabledInteraction',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁用高亮区域交互',
            'en-US': 'disabledInteraction',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁用高亮区域交互',
            'en-US': 'Disable interaction on highlighted area.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'gap',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'gap',
            'en-US': 'gap',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '控制高亮区域的圆角边框和显示间距',
            'en-US':
              'Control the radius of the highlighted area and the offset between highlighted area and the element.',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'keyboard',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否启用键盘快捷行为',
            'en-US': 'keyboard',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否启用键盘快捷行为',
            'en-US': 'Whether to enable keyboard shortcuts',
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
              'Position of the guide card relative to the target element',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'center',
                value: 'center',
              },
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
        name: 'current',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前处于哪一步',
            'en-US': 'current',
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
        setter: [
          {
            componentName: 'NumberSetter',
          },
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
        name: 'actionsRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义操作按钮',
            'en-US': 'Custom action',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义操作按钮',
            'en-US': 'custom action',
          },
        },
        setter: [
          {
            componentName: 'JsonSetter',
          },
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
      {
        name: 'getPopupContainer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Tour 浮层的渲染节点',
            'en-US': 'getPopupContainer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置 Tour 浮层的渲染节点，默认是 body',
            'en-US': 'Set the rendering node of Tour floating layer',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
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
            "onClose(...args) {\n  // Callback function on shutdown\n  console.log('onClose', ...args)\n}",
        },
        {
          name: 'onFinish',
          description: {
            type: 'i18n',
            'zh-CN': '引导完成时的回调',
            'en-US': 'Callback when the tour is finished',
          },
          template:
            "onFinish(...args) {\n  // Callback when the tour is finished\n  console.log('onFinish', ...args)\n}",
        },
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '步骤改变时的回调，current 为当前的步骤',
            'en-US':
              'Callback when the step changes. Current is the previous step',
          },
          template:
            "onChange(...args) {\n  // Callback when the step changes. Current is the previous step\n  console.log('onChange', ...args)\n}",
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
        componentName: 'Tour',
        props: {
          steps: [],
          open: false,
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
