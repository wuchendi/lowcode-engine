import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (tooltip); see https://antdv.com/components/tooltip-cn
const meta = {
  componentName: 'ATooltip',
  title: {
    type: 'i18n',
    'zh-CN': '文字提示',
    'en-US': 'Tooltip',
  },
  description: {
    type: 'i18n',
    'zh-CN': '警告提示，展现需要关注的信息。',
    'en-US': 'A simple text popup tip.',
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
  docUrl: 'https://antdv.com/components/tooltip-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '提示文字',
            'en-US': 'title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '提示文字',
            'en-US': 'The text shown in the tooltip',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'align',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'align',
            'en-US': 'align',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '该值将合并到 placement 的配置中，设置参考 dom-align',
            'en-US':
              "this value will be merged into placement's config, please refer to the settings dom-align",
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'arrowPointAtCenter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '箭头是否指向目标元素中心',
            'en-US': 'arrowPointAtCenter',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '箭头是否指向目标元素中心',
            'en-US': 'Whether the arrow is pointed at the center of target',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'arrow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'arrow',
            'en-US': 'arrow',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '修改箭头的显示状态以及修改箭头是否指向目标元素中心',
            'en-US':
              "Change arrow's visible state and change whether the arrow is pointed at the center of target.",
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
        name: 'autoAdjustOverflow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '气泡被遮挡时自动调整位置',
            'en-US': 'autoAdjustOverflow',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '气泡被遮挡时自动调整位置',
            'en-US':
              'Whether to adjust popup placement automatically when popup is off screen',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'color',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '背景颜色',
            'en-US': 'The background color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '背景颜色',
            'en-US': 'The background color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
      },
      {
        name: 'destroyTooltipOnHide',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'destroyTooltipOnHide',
            'en-US': 'destroyTooltipOnHide',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '隐藏后是否销毁 tooltip',
            'en-US': 'Whether to destroy tooltip on hide',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'getPopupContainer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '浮层渲染父节点',
            'en-US': 'getPopupContainer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '浮层渲染父节点，默认渲染到 body 上',
            'en-US':
              'The DOM container of the tip, the default behavior is to create a div element in body.',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'mouseEnterDelay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'mouseEnterDelay',
            'en-US': 'Delay in seconds',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '鼠标移入后延时多少才显示 Tooltip，单位：秒',
            'en-US': 'Delay in seconds, before tooltip is shown on mouse enter',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0.1,
      },
      {
        name: 'mouseLeaveDelay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'mouseLeaveDelay',
            'en-US': 'Delay in seconds',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '鼠标移出后延时多少才隐藏 Tooltip，单位：秒',
            'en-US':
              'Delay in seconds, before tooltip is hidden on mouse leave',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0.1,
      },
      {
        name: 'overlayClassName',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '卡片类名',
            'en-US': 'overlayClassName',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '卡片类名',
            'en-US': 'Class name of the tooltip card',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'overlayStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '卡片样式',
            'en-US': 'overlayStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '卡片样式',
            'en-US': 'Style of the tooltip card',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'overlayInnerStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '卡片内容区域样式',
            'en-US': 'overlayInnerStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '卡片内容区域样式',
            'en-US': 'Style of the tooltip inner content',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'placement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '气泡框位置',
            'en-US': 'placement',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '气泡框位置，可选 top left right bottom topLeft topRight bottomLeft bottomRight leftTop leftBottom rightTop rightBottom',
            'en-US':
              'The position of the tooltip relative to the target, which can be one of top left right bottom topLeft topRight bottomLeft bottomRight leftTop leftBottom rightTop rightBottom',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'top',
      },
      {
        name: 'trigger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '触发行为',
            'en-US': 'Tooltip trigger mode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '触发行为，可选 hover/focus/click/contextmenu',
            'en-US': 'Tooltip trigger mode',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'hover',
      },
      {
        name: 'v-model:open',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '用于手动控制浮层显隐',
            'en-US': 'v-model:open',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '用于手动控制浮层显隐, 小于 4.0.0 使用 visible',
            'en-US':
              'Whether the floating tooltip card is open or not, Use visible under 4.0.0',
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
          name: 'onOpenChange',
          description: {
            type: 'i18n',
            'zh-CN': '显示隐藏的回调',
            'en-US':
              'Callback executed when visibility of the tooltip card is changed',
          },
          template:
            "onOpenChange(extParams) {\n  // Callback executed when visibility of the tooltip card is changed\n  console.log('onOpenChange', extParams)\n}",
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
        'zh-CN': '文字提示',
        'en-US': 'Tooltip',
      },
      screenshot: './screenshots/tooltip.webp',
      schema: {
        componentName: 'ATooltip',
        props: {
          title: '标题',
          content: '内容',
        },
        children: [
          {
            componentName: 'AButton',
            props: {},
            children: '文字提示',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
