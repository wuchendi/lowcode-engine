import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (link); see https://element.eleme.cn/#/zh-CN/component/link
const meta = {
  componentName: 'ElLink',
  title: {
    type: 'i18n',
    'zh-CN': '文字链接',
    'en-US': 'Link',
  },
  description: {
    type: 'i18n',
    'zh-CN': '文字超链接',
    'en-US': 'Text hyperlink',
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/link',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '类型',
            'en-US': 'Type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '类型',
            'en-US': 'type',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'primary',
                value: 'primary',
              },
              {
                title: 'success',
                value: 'success',
              },
              {
                title: 'warning',
                value: 'warning',
              },
              {
                title: 'danger',
                value: 'danger',
              },
              {
                title: 'info',
                value: 'info',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'default',
      },
      {
        name: 'underline',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否下划线',
            'en-US': 'underline',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否下划线',
            'en-US': 'whether the component has underline',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用状态',
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用状态',
            'en-US': 'whether the component is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'href',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '原生 href 属性',
            'en-US': 'href',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生 href 属性',
            'en-US': "same as native hyperlink's href",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标类名',
            'en-US': 'Class name of icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标类名',
            'en-US': 'class name of icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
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
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '文字链接',
        'en-US': 'Link',
      },
      screenshot: './screenshots/link.webp',
      schema: {
        componentName: 'ElLink',
        props: {},
        children: '文字链接',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
