import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (tour); see https://ant.design/components/tour-cn
const meta = {
  componentName: 'Tour',
  title: '漫游式引导',
  group: 'Ant Design 组件',
  category: '数据展示',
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
          tip: '是否显示箭头，包含是否指向元素中心的配置',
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
            'en-US': 'closeIcon',
          },
          tip: '自定义关闭按钮',
        },
        setter: [
          {
            componentName: 'StringSetter',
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
        name: 'disabledInteraction',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁用高亮区域交互',
            'en-US': 'disabledInteraction',
          },
          tip: '禁用高亮区域交互',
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
          tip: '控制高亮区域的圆角边框和显示间距',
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
        name: 'keyboard',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否启用键盘快捷行为',
            'en-US': 'keyboard',
          },
          tip: '是否启用键盘快捷行为',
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
          tip: '引导卡片相对于目标元素的位置',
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
            'en-US': 'mask',
          },
          tip: '是否启用蒙层，也可传入配置改变蒙层样式和填充色',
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
            'en-US': 'type',
          },
          tip: '类型，影响底色与文字颜色',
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
            'en-US': 'open',
          },
          tip: '打开引导',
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
          tip: '当前处于哪一步',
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
          tip: '是否支持当前元素滚动到视窗内，也可传入配置指定滚动视窗的相关参数',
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
            'en-US': 'indicatorsRender',
          },
          tip: '自定义指示器',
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
            'en-US': 'actionsRender',
          },
          tip: '自定义操作按钮',
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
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
            'en-US': 'zIndex',
          },
          tip: 'Tour 的层级',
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
            'zh-CN': ' Tour 浮层的渲染节点',
            'en-US': 'getPopupContainer',
          },
          tip: '设置 Tour 浮层的渲染节点，默认是 body',
        },
        setter: 'FunctionSetter',
        supportVariable: true,
        defaultValue: 'body',
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onClose',
          description: '关闭引导时的回调函数',
          template:
            "onClose(...args) {\n  // 关闭引导时的回调函数\n  console.log('onClose', ...args)\n}",
        },
        {
          name: 'onFinish',
          description: '引导完成时的回调',
          template:
            "onFinish(...args) {\n  // 引导完成时的回调\n  console.log('onFinish', ...args)\n}",
        },
        {
          name: 'onChange',
          description: '步骤改变时的回调，current 为当前的步骤',
          template:
            "onChange(...args) {\n  // 步骤改变时的回调，current 为当前的步骤\n  console.log('onChange', ...args)\n}",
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
      title: '漫游式引导',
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
