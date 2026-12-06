import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (icon); see https://element-plus.org/zh-CN/component/icon.html
const meta = {
  componentName: 'ElSvgIcon',
  title: {
    type: 'i18n',
    'zh-CN': 'SVG 图标',
    'en-US': 'SVG Icon',
  },
  description: {
    type: 'i18n',
    'zh-CN': 'Element Plus 图标集中的一个图标，放在图标组件中使用。',
    'en-US': 'One of the Element Plus icons, placed in an Icon.',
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
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标名称',
            'en-US': 'Icon name',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '图标名称，即 @element-plus/icons-vue 的导出名，例如 Search',
            'en-US':
              'Icon name, an export of @element-plus/icons-vue such as Search',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element-plus',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: false,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onClick',
          description: {
            type: 'i18n',
            'zh-CN': '点击时触发',
            'en-US': 'Triggered on click',
          },
          template:
            "onClick(event, extParams) {\n  console.log('onClick', event)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [],
} as IPublicTypeComponentMetadata

export default meta
