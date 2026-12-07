import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (carousel); see https://antdv.com/components/carousel-cn
const meta = {
  componentName: 'ACarousel',
  title: {
    type: 'i18n',
    'zh-CN': '走马灯',
    'en-US': 'Carousel',
  },
  description: {
    type: 'i18n',
    'zh-CN': '旋转木马，一组轮播的区域。',
    'en-US': 'A carousel component. Scales with its container.',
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
  docUrl: 'https://antdv.com/components/carousel-cn',
  devMode: 'proCode',
  configure: {
    props: [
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
            'zh-CN': '是否自动切换',
            'en-US': 'Whether to scroll automatically',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'dotPosition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '面板指示点位置',
            'en-US': 'dotPosition',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '面板指示点位置，可选 top bottom left right',
            'en-US':
              'The position of the dots, which can be one of top bottom left right',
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
            'zh-CN': '是否显示面板指示点',
            'en-US': 'Whether to show the dots at the bottom of the gallery',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'dotsClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '面板指示点类名',
            'en-US': 'dotsClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '面板指示点类名',
            'en-US': 'Class name of the dots',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'slick-dots',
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
        setter: 'FunctionSetter',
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
        setter: 'FunctionSetter',
        supportVariable: true,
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
        componentName: 'ACarousel',
        children: [
          {
            componentName: 'div',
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
            componentName: 'div',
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
