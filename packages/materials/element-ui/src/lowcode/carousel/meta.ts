import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (carousel); see https://element.eleme.cn/#/zh-CN/component/carousel
const meta = {
  componentName: 'ElCarousel',
  title: {
    type: 'i18n',
    'zh-CN': '走马灯',
    'en-US': 'Carousel',
  },
  description: {
    type: 'i18n',
    'zh-CN': '在有限空间内，循环播放同一类型的图片、文字等内容',
    'en-US': 'Loop a series of images or texts in a limited space',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '其他',
    'en-US': 'Others',
  },
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/carousel',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'height',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '走马灯的高度',
            'en-US': 'Height of the carousel',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '走马灯的高度',
            'en-US': 'height of the carousel',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'initialIndex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '初始状态激活的幻灯片的索引',
            'en-US': 'initialIndex',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '初始状态激活的幻灯片的索引，从 0 开始',
            'en-US': 'index of the initially active slide (starting from 0)',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'trigger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指示器的触发方式',
            'en-US': 'How indicators are triggered',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指示器的触发方式',
            'en-US': 'how indicators are triggered',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
            'zh-CN': '是否自动切换',
            'en-US': 'whether automatically loop the slides',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'interval',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自动切换的时间间隔',
            'en-US': 'interval',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自动切换的时间间隔，单位为毫秒',
            'en-US': 'interval of the auto loop, in milliseconds',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 3000,
      },
      {
        name: 'indicatorPosition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指示器的位置',
            'en-US': 'Position of the indicators',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指示器的位置',
            'en-US': 'position of the indicators',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'outside',
                value: 'outside',
              },
              {
                title: 'none',
                value: 'none',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'arrow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '切换箭头的显示时机',
            'en-US': 'When arrows are shown',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '切换箭头的显示时机',
            'en-US': 'when arrows are shown',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'always',
                value: 'always',
              },
              {
                title: 'hover',
                value: 'hover',
              },
              {
                title: 'never',
                value: 'never',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'hover',
      },
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '走马灯的类型',
            'en-US': 'Type of the Carousel',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '走马灯的类型',
            'en-US': 'type of the Carousel',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'loop',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否循环显示',
            'en-US': 'loop',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否循环显示',
            'en-US': 'display the items in loop',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'direction',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '走马灯展示的方向',
            'en-US': 'Display direction',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '走马灯展示的方向',
            'en-US': 'display direction',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'horizontal',
                value: 'horizontal',
              },
              {
                title: 'vertical',
                value: 'vertical',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'horizontal',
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
            'zh-CN': '幻灯片切换时触发',
            'en-US': 'triggers when the active slide switches',
          },
          template:
            "onChange(extParams) {\n  // triggers when the active slide switches\n  console.log('onChange', extParams)\n}",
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
        'zh-CN': '走马灯',
        'en-US': 'Carousel',
      },
      screenshot: './screenshots/carousel.webp',
      schema: {
        componentName: 'ElCarousel',
        props: {
          height: '150px',
        },
        children: [
          {
            componentName: 'ElCarouselItem',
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
            componentName: 'ElCarouselItem',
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
