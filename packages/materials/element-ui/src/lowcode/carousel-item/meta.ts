import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (carousel); see https://element.eleme.cn/#/zh-CN/component/carousel
const meta = {
  componentName: 'ElCarouselItem',
  title: {
    type: 'i18n',
    'zh-CN': '走马灯 CarouselItem',
    'en-US': 'Carousel CarouselItem',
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
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '幻灯片的名字',
            'en-US': 'Name of the item',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '幻灯片的名字，可用作 setActiveItem 的参数',
            'en-US': 'name of the item, can be used in setActiveItem',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'label',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '该幻灯片所对应指示器的文本',
            'en-US': 'label',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '该幻灯片所对应指示器的文本',
            'en-US': 'text content for the corresponding indicator',
          },
        },
        setter: 'StringSetter',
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
      nestingRule: {
        parentWhitelist: ['ElCarousel'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '走马灯 CarouselItem',
        'en-US': 'Carousel CarouselItem',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'ElCarouselItem',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
