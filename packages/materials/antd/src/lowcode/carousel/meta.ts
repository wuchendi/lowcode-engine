import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (carousel); see https://ant.design/components/carousel-cn
const meta = {
  componentName: 'Carousel',
  title: '走马灯',
  group: 'Ant Design 组件',
  category: '数据展示',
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
          tip: '是否显示箭头',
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
          tip: '是否自动切换，如果为 object 可以指定 dotDuration 来展示指示点进度条',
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
          tip: '自动切换的间隔（毫秒）',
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
          tip: '高度自适应',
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
          tip: '面板指示点位置，可选 top bottom start end',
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
          tip: '是否显示面板指示点，如果为 object 则可以指定 dotsClass',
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
        name: 'draggable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否启用拖拽切换',
            'en-US': 'draggable',
          },
          tip: '是否启用拖拽切换',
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
          tip: '使用渐变切换动效',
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
          tip: '是否无限循环切换（实现方式是复制两份 children 元素，如果子元素有副作用则可能会引发 bug）',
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
          tip: '切换动效的时间（毫秒）',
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
          tip: '动画效果',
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
            'en-US': 'effect',
          },
          tip: '动画效果函数',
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
          tip: '切换面板的回调',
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
          tip: '切换面板的回调',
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
          tip: '是否等待切换动画',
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
      title: '走马灯',
      screenshot: './screenshots/carousel.webp',
      schema: {
        componentName: 'Carousel',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
