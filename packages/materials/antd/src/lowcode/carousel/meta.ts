import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (carousel); see https://ant.design/components/carousel-cn
const meta = {
  componentName: 'Carousel',
  title: {
    type: 'i18n',
    'zh-CN': '走马灯',
    'en-US': 'Carousel',
  },
  description: {
    type: 'i18n',
    'zh-CN': '一组轮播的区域。',
    'en-US': 'A set of carousel areas.',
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
  docUrl: 'https://ant.design/components/carousel-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'arrows',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示箭头',
            'en-US': 'arrows',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示箭头',
            'en-US': 'Whether to show switch arrows',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'autoplay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否自动切换',
            'en-US': 'autoplay',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否自动切换，如果为 object 可以指定 dotDuration 来展示指示点进度条',
            'en-US':
              'Whether to scroll automatically, you can specify autoplay={{ dotDuration: true }} to display the progress bar',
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
        defaultValue: false,
      },
      {
        name: 'autoplaySpeed',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自动切换的间隔',
            'en-US': 'autoplaySpeed',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自动切换的间隔（毫秒）',
            'en-US': 'Delay between each auto scroll (in milliseconds)',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 3000,
      },
      {
        name: 'adaptiveHeight',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '高度自适应',
            'en-US': 'adaptiveHeight',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '高度自适应',
            'en-US': "Adjust the slide's height automatically",
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'dotPlacement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '面板指示点位置',
            'en-US': 'dotPlacement',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '面板指示点位置，可选 top bottom start end',
            'en-US':
              'The position of the dots, which can be one of top bottom start end',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'bottom',
      },
      {
        name: 'dots',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示面板指示点',
            'en-US': 'dots',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示面板指示点，如果为 object 则可以指定 dotsClass',
            'en-US':
              'Whether to show the dots at the bottom of the gallery, object for dotsClass',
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
        name: 'draggable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否启用拖拽切换',
            'en-US': 'draggable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否启用拖拽切换',
            'en-US': 'Enable scrollable via dragging on desktop',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'fade',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '使用渐变切换动效',
            'en-US': 'fade',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '使用渐变切换动效',
            'en-US': 'Whether to use fade transition',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'infinite',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否无限循环切换',
            'en-US': 'infinite',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否无限循环切换（实现方式是复制两份 children 元素，如果子元素有副作用则可能会引发 bug）',
            'en-US': 'Infinitely wrap around contents',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'speed',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '切换动效的时间',
            'en-US': 'speed',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '切换动效的时间（毫秒）',
            'en-US': 'Animation speed in milliseconds',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 500,
      },
      {
        name: 'easing',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '动画效果',
            'en-US': 'easing',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '动画效果',
            'en-US': 'Transition interpolation function name',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'linear',
      },
      {
        name: 'effect',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '动画效果函数',
            'en-US': 'Transition effect',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '动画效果函数',
            'en-US': 'Transition effect',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'scrollx',
                value: 'scrollx',
              },
              {
                title: 'fade',
                value: 'fade',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'scrollx',
      },
      {
        name: 'afterChange',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '切换面板的回调',
            'en-US': 'afterChange',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '切换面板的回调',
            'en-US': 'Callback function called after the current index changes',
          },
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'beforeChange',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '切换面板的回调',
            'en-US': 'beforeChange',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '切换面板的回调',
            'en-US':
              'Callback function called before the current index changes',
          },
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'waitForAnimate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否等待切换动画',
            'en-US': 'waitForAnimate',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否等待切换动画',
            'en-US': 'Whether to wait for the animation when switching',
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
      events: [],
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
        'zh-CN': '走马灯',
        'en-US': 'Carousel',
      },
      screenshot: './screenshots/carousel.webp',
      schema: {
        componentName: 'Carousel',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
