import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (swipe); see https://vant-ui.github.io/vant/#/zh-CN/swipe
const meta = {
  componentName: 'VanSwipe',
  title: {
    type: 'i18n',
    'zh-CN': '轮播',
    'en-US': 'Swipe',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于循环播放一组图片或内容。',
    'en-US': 'Used to loop a group of pictures or content.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '展示组件',
    'en-US': 'Display Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/swipe',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'autoplay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自动轮播间隔',
            'en-US': 'Autoplay interval',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自动轮播间隔，单位为 ms',
            'en-US': 'Autoplay interval (ms)',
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
        name: 'duration',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '动画时长',
            'en-US': 'Animation duration',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '动画时长，单位为 ms',
            'en-US': 'Animation duration (ms)',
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
        defaultValue: '500',
      },
      {
        name: 'initialSwipe',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '初始位置索引值',
            'en-US': 'Index of initial swipe',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '初始位置索引值',
            'en-US': 'Index of initial swipe, start from 0',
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
        name: 'width',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '滑块宽度',
            'en-US': 'Width of swipe item',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '滑块宽度，单位为 px',
            'en-US': 'Width of swipe item',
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
        defaultValue: 'auto',
      },
      {
        name: 'height',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '滑块高度',
            'en-US': 'Height of swipe item',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '滑块高度，单位为 px',
            'en-US': 'Height of swipe item',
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
        defaultValue: 'auto',
      },
      {
        name: 'loop',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启循环播放',
            'en-US': 'Whether to enable loop',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启循环播放',
            'en-US': 'Whether to enable loop',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'showIndicators',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示指示器',
            'en-US': 'Whether to show indicators',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示指示器',
            'en-US': 'Whether to show indicators',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'vertical',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为纵向滚动',
            'en-US': 'vertical',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为纵向滚动',
            'en-US': 'Whether to be vertical Scrolling',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'touchable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否可以通过手势滑动',
            'en-US': 'touchable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否可以通过手势滑动',
            'en-US': 'Whether to allow swipe by touch gesture',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'stopPropagation',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否阻止滑动事件冒泡',
            'en-US': 'stopPropagation',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否阻止滑动事件冒泡',
            'en-US': 'Whether to stop touchmove event propagation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'lazyRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否延迟渲染未展示的轮播',
            'en-US': 'lazyRender',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否延迟渲染未展示的轮播',
            'en-US': 'Whether to enable lazy render',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'indicatorColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指示器颜色',
            'en-US': 'Indicator color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指示器颜色',
            'en-US': 'Indicator color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#1989fa',
      },
      {
        name: 'indicator',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义指示器',
            'en-US': 'Custom indicator',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义指示器',
            'en-US': 'Custom indicator',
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
            'zh-CN': '每一页轮播结束后触发',
            'en-US': 'Emitted when current swipe changed',
          },
          template:
            "onChange(extParams) {\n  // Emitted when current swipe changed\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onDragStart',
          description: {
            type: 'i18n',
            'zh-CN': '当用户开始拖动轮播组件时触发',
            'en-US': 'Emitted when user starts dragging the swipe',
          },
          template:
            "onDragStart(extParams) {\n  // Emitted when user starts dragging the swipe\n  console.log('onDragStart', extParams)\n}",
        },
        {
          name: 'onDragEnd',
          description: {
            type: 'i18n',
            'zh-CN': '当用户结束拖动轮播组件时触发',
            'en-US': 'Emitted when user ends dragging the swipe',
          },
          template:
            "onDragEnd(extParams) {\n  // Emitted when user ends dragging the swipe\n  console.log('onDragEnd', extParams)\n}",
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
        'zh-CN': '轮播',
        'en-US': 'Swipe',
      },
      screenshot: './screenshots/swipe.webp',
      schema: {
        componentName: 'VanSwipe',
        props: {},
        children: [
          {
            componentName: 'VanSwipeItem',
            props: {},
            children: [
              {
                componentName: 'div',
                props: {
                  style: {
                    height: '150px',
                    background: '#99a9bf',
                  },
                },
                children: '1',
              },
            ],
          },
          {
            componentName: 'VanSwipeItem',
            props: {},
            children: [
              {
                componentName: 'div',
                props: {
                  style: {
                    height: '150px',
                    background: '#d3dce6',
                  },
                },
                children: '2',
              },
            ],
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
