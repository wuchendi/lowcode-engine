import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (space); see https://vant-ui.github.io/vant/#/zh-CN/space
const meta = {
  componentName: 'VanSpace',
  title: {
    type: 'i18n',
    'zh-CN': '间距',
    'en-US': 'Space',
  },
  description: {
    type: 'i18n',
    'zh-CN': '设置元素之间的间距。',
    'en-US': 'Set the spacing between elements.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '基础组件',
    'en-US': 'Basic Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/space',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'direction',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '间距方向',
            'en-US': 'Spacing direction',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '间距方向',
            'en-US': 'Spacing direction',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'horizontal',
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '间距大小',
            'en-US': 'Spacing size',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '间距大小，如 20px 2em，默认单位为 px，支持数组形式来分别设置横向和纵向间距',
            'en-US':
              'Spacing size, such as 20px 2em. The default unit is px, supports using array to set horizontal and vertical spacing',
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
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
        defaultValue: '8px',
      },
      {
        name: 'align',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '子元素的对齐方式',
            'en-US': 'Spacing alignment',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置子元素的对齐方式',
            'en-US': 'Spacing alignment',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'wrap',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否自动换行',
            'en-US': 'Whether to wrap automatically',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否自动换行，仅适用于水平方向排列',
            'en-US':
              'Whether to wrap automatically, only for horizontal alignment',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'fill',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'fill',
            'en-US': 'fill',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否让 Space 变为一个块级元素，填充整个父元素',
            'en-US':
              'Whether to render Space as a block element and fill the parent element',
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
        'zh-CN': '间距',
        'en-US': 'Space',
      },
      screenshot: './screenshots/space.webp',
      schema: {
        componentName: 'VanSpace',
        children: [
          {
            componentName: 'VanButton',
            props: {},
            children: '按钮一',
          },
          {
            componentName: 'VanButton',
            props: {},
            children: '按钮二',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
