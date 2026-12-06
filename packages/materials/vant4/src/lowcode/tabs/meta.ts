import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (tab); see https://vant-ui.github.io/vant/#/zh-CN/tab
const meta = {
  componentName: 'VanTabs',
  title: {
    type: 'i18n',
    'zh-CN': '标签页',
    'en-US': 'Tab',
  },
  description: {
    type: 'i18n',
    'zh-CN': '选项卡组件，用于在不同的内容区域之间进行切换。',
    'en-US': 'Used to switch between different content areas.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/tab',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model:active',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '绑定当前选中标签的标识符',
            'en-US': 'Index of active tab',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '绑定当前选中标签的标识符',
            'en-US': 'Index of active tab',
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
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '样式风格类型',
            'en-US': 'type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '样式风格类型，可选值为 card',
            'en-US': 'Can be set to line card',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'line',
      },
      {
        name: 'color',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标签主题色',
            'en-US': 'Tab color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标签主题色',
            'en-US': 'Tab color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#1989fa',
      },
      {
        name: 'background',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标签栏背景色',
            'en-US': 'Background color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标签栏背景色',
            'en-US': 'Background color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: 'white',
      },
      {
        name: 'duration',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '动画时间',
            'en-US': "Toggle tab's animation time",
          },
          tip: {
            type: 'i18n',
            'zh-CN': '动画时间，单位秒，设置为 0 可以禁用动画',
            'en-US': "Toggle tab's animation time",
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
        defaultValue: '0.3',
      },
      {
        name: 'lineWidth',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '底部条宽度',
            'en-US': 'Width of tab line',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '底部条宽度，默认单位 px',
            'en-US': 'Width of tab line',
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
        defaultValue: '40px',
      },
      {
        name: 'lineHeight',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '底部条高度',
            'en-US': 'Height of tab line',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '底部条高度，默认单位 px',
            'en-US': 'Height of tab line',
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
        defaultValue: '3px',
      },
      {
        name: 'animated',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'animated',
            'en-US': 'animated',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否开启切换标签内容时的转场动画（开启该属性后，内容区如果有粘性布局将会不达预期）',
            'en-US':
              'Whether to change tabs with animation (After enabling this attribute, if there is a sticky layout in the content area, it will not meet expectations)',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'border',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示标签栏外边框',
            'en-US': 'border',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示标签栏外边框，仅在 type="line" 时有效',
            'en-US': 'Whether to show border when type="line"',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'ellipsis',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否省略过长的标题文字',
            'en-US': 'ellipsis',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否省略过长的标题文字（仅在 shrink 为 false 且 tab 数量小于等于 swipe-threshold 时生效）',
            'en-US':
              'Whether to ellipsis too long title (Takes effect only if shrink is false and the number of tabs is less than or equal to swipe-threshold)',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'sticky',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否使用粘性布局',
            'en-US': 'sticky',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否使用粘性布局',
            'en-US': 'Whether to use sticky mode',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'shrink',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启左侧收缩布局',
            'en-US': 'shrink',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启左侧收缩布局',
            'en-US': 'Whether to shrink the the tabs to the left',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'swipeable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启手势左右滑动切换',
            'en-US': 'swipeable',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否开启手势左右滑动切换（开启该属性后，内容区如果有粘性布局将会不达预期）',
            'en-US':
              'Whether to enable gestures to slide left and right (After enabling this attribute, if there is a sticky layout in the content area, it will not meet expectations)',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'lazyRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启延迟渲染',
            'en-US': 'lazyRender',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启延迟渲染（首次切换到标签时才触发内容渲染）',
            'en-US': 'Whether to enable tab content lazy render',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'scrollspy',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启滚动导航',
            'en-US': 'scrollspy',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启滚动导航',
            'en-US': 'Whether to use scrollspy mode',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'showHeader',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示标题栏',
            'en-US': 'showHeader',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示标题栏',
            'en-US': 'Whether to show title bar',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'offsetTop',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '粘性布局下吸顶时与顶部的距离',
            'en-US': 'Sticky offset top',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '粘性布局下吸顶时与顶部的距离，支持 px vw vh rem 单位，默认 px',
            'en-US':
              'Sticky offset top , supports px vw vh rem unit, default px',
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
        name: 'swipeThreshold',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '滚动阈值',
            'en-US': 'Swipe tabs threshold',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '滚动阈值，标签数量超过阈值且总宽度超过标签栏宽度时开始横向滚动（仅在 shrink 为 false 且 ellipsis 为 true 时生效）',
            'en-US':
              'Set swipe tabs threshold (Takes effect only when shrink is false and ellipsis is true)',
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
        name: 'titleActiveColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标题选中态颜色',
            'en-US': 'Title active color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题选中态颜色',
            'en-US': 'Title active color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
      },
      {
        name: 'titleInactiveColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标题默认态颜色',
            'en-US': 'Title inactive color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题默认态颜色',
            'en-US': 'Title inactive color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
      },
      {
        name: 'beforeChange',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '切换标签前的回调函数',
            'en-US': 'beforeChange',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '切换标签前的回调函数，返回 false 可阻止切换，支持返回 Promise',
            'en-US':
              'Callback function before changing tabs, return false to prevent change, support return Promise',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'nav-left',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标签栏左侧内容',
            'en-US': 'Custom nav left content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标签栏左侧内容',
            'en-US': 'Custom nav left content',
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
        name: 'nav-right',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标签栏右侧内容',
            'en-US': 'Custom nav right content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标签栏右侧内容',
            'en-US': 'Custom nav right content',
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
        name: 'nav-bottom',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标签栏下方内容',
            'en-US': 'Custom nav bottom content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标签栏下方内容',
            'en-US': 'Custom nav bottom content',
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
          name: 'onClickTab',
          description: {
            type: 'i18n',
            'zh-CN': '点击标签时触发',
            'en-US': 'Emitted when a tab is clicked',
          },
          template:
            "onClickTab(extParams) {\n  // Emitted when a tab is clicked\n  console.log('onClickTab', extParams)\n}",
        },
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '当前激活的标签改变时触发',
            'en-US': 'Emitted when active tab changed',
          },
          template:
            "onChange(extParams) {\n  // Emitted when active tab changed\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onRendered',
          description: {
            type: 'i18n',
            'zh-CN': '标签内容首次渲染时触发（仅在开启延迟渲染后触发）',
            'en-US': 'Emitted when content first rendered in lazy-render mode',
          },
          template:
            "onRendered(extParams) {\n  // Emitted when content first rendered in lazy-render mode\n  console.log('onRendered', extParams)\n}",
        },
        {
          name: 'onScroll',
          description: {
            type: 'i18n',
            'zh-CN': '滚动时触发，仅在 sticky 模式下生效',
            'en-US': 'Emitted when tab scrolling in sticky mode',
          },
          template:
            "onScroll(extParams) {\n  // Emitted when tab scrolling in sticky mode\n  console.log('onScroll', extParams)\n}",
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
        'zh-CN': '标签页',
        'en-US': 'Tab',
      },
      screenshot: './screenshots/tabs.webp',
      schema: {
        componentName: 'VanTabs',
        children: [
          {
            componentName: 'VanTab',
            props: {
              title: '标签一',
            },
            children: [
              {
                componentName: 'div',
                props: {},
                children: '内容一',
              },
            ],
          },
          {
            componentName: 'VanTab',
            props: {
              title: '标签二',
            },
            children: [
              {
                componentName: 'div',
                props: {},
                children: '内容二',
              },
            ],
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
