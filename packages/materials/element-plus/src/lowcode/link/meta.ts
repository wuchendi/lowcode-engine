import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (link); see https://element-plus.org/zh-CN/component/link.html
const meta = {
  componentName: 'ElLink',
  title: {
    type: 'i18n',
    'zh-CN': '链接',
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
  docUrl: 'https://element-plus.org/zh-CN/component/link.html',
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
              {
                title: 'default',
                value: 'default',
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
            'zh-CN': '控制下划线是否出现',
            'en-US': 'When underlines should appear',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '控制下划线是否出现',
            'en-US': 'when underlines should appear',
          },
        },
        setter: [
          {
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
          {
            componentName: 'BoolSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 'hover',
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
        name: 'target',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '同原生 target 属性',
            'en-US': 'target',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '同原生 target 属性',
            'en-US': "same as native hyperlink's target",
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: '_blank',
                value: '_blank',
              },
              {
                title: '_parent',
                value: '_parent',
              },
              {
                title: '_self',
                value: '_self',
              },
              {
                title: '_top',
                value: '_top',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标组件',
            'en-US': 'Icon component',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标组件',
            'en-US': 'icon component',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element-plus',
              component: 'ElSvgIcon',
              nameProp: 'name',
              wrapper: 'ElIcon',
            },
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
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
        'zh-CN': '链接',
        'en-US': 'Link',
      },
      screenshot: './screenshots/link.webp',
      schema: {
        componentName: 'ElLink',
        props: {},
        children: '链接',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
