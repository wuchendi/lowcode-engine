import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (icon); see https://element-plus.org/zh-CN/component/icon.html
const meta = {
  componentName: 'ElIcon',
  title: {
    type: 'i18n',
    'zh-CN': '图标',
    'en-US': 'Icon',
  },
  description: {
    type: 'i18n',
    'zh-CN': 'Element Plus 提供了一套常用的图标集合。',
    'en-US': 'Element Plus provides a set of common icons.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '基础组件',
    'en-US': 'Basic',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/icon.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'color',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'svg 的 fill 颜色',
            'en-US': "SVG tag's fill attribute",
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'svg 的 fill 颜色',
            'en-US': "SVG tag's fill attribute",
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'SVG 图标的大小',
            'en-US': 'SVG icon size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'SVG 图标的大小，size x size',
            'en-US': 'SVG icon size, size x size',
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
        'zh-CN': '图标',
        'en-US': 'Icon',
      },
      screenshot: './screenshots/icon.webp',
      schema: {
        componentName: 'ElIcon',
        props: {
          size: 24,
        },
        children: [
          {
            componentName: 'ElSvgIcon',
            props: {
              name: 'StarFilled',
            },
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
