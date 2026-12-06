import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (button); see https://element.eleme.cn/#/zh-CN/component/button
const meta = {
  componentName: 'ElButton',
  title: {
    type: 'i18n',
    'zh-CN': '按钮',
    'en-US': 'Button',
  },
  description: {
    type: 'i18n',
    'zh-CN': '常用的操作按钮。',
    'en-US': 'Commonly used button.',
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/button',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '尺寸',
            'en-US': 'Button size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '尺寸',
            'en-US': 'button size',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'medium',
                value: 'medium',
              },
              {
                title: 'small',
                value: 'small',
              },
              {
                title: 'mini',
                value: 'mini',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '类型',
            'en-US': 'Button type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '类型',
            'en-US': 'button type',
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
                title: 'text',
                value: 'text',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'plain',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否朴素按钮',
            'en-US': 'plain',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否朴素按钮',
            'en-US': "determine whether it's a plain button",
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'round',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否圆角按钮',
            'en-US': 'round',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否圆角按钮',
            'en-US': "determine whether it's a round button",
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'circle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否圆形按钮',
            'en-US': 'circle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否圆形按钮',
            'en-US': "determine whether it's a circle button",
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否加载中状态',
            'en-US': "Determine whether it's loading",
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否加载中状态',
            'en-US': "determine whether it's loading",
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用状态',
            'en-US': 'Disable the button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用状态',
            'en-US': 'disable the button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标类名',
            'en-US': 'Icon class name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标类名',
            'en-US': 'icon class name',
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
      {
        name: 'autofocus',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否默认聚焦',
            'en-US': 'autofocus',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否默认聚焦',
            'en-US': "same as native button's autofocus",
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'nativeType',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '原生 type 属性',
            'en-US': 'nativeType',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生 type 属性',
            'en-US': "same as native button's type",
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'button',
                value: 'button',
              },
              {
                title: 'submit',
                value: 'submit',
              },
              {
                title: 'reset',
                value: 'reset',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'button',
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
        'zh-CN': '按钮',
        'en-US': 'Button',
      },
      screenshot: './screenshots/button.webp',
      schema: {
        componentName: 'ElButton',
        props: {},
        children: '按钮',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
