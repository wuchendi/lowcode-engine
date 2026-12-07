import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (button); see https://element-plus.org/zh-CN/component/button.html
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
  docUrl: 'https://element-plus.org/zh-CN/component/button.html',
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
                title: 'large',
                value: 'large',
              },
              {
                title: 'default',
                value: 'default',
              },
              {
                title: 'small',
                value: 'small',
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
            'zh-CN': '按钮类型',
            'en-US': 'Button type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '按钮类型，在设置color时，后者优先。',
            'en-US': 'button type, when setting color, the latter prevails',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'default',
                value: 'default',
              },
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
            'zh-CN': '是否为朴素按钮',
            'en-US': 'plain',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为朴素按钮',
            'en-US': "determine whether it's a plain button",
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'text',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为文字按钮',
            'en-US': 'text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为文字按钮',
            'en-US': "determine whether it's a text button",
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'bg',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示文字按钮背景颜色',
            'en-US': 'bg',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示文字按钮背景颜色',
            'en-US':
              'determine whether the text button background color is always on',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'link',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为链接按钮',
            'en-US': 'link',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为链接按钮',
            'en-US': "determine whether it's a link button",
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
            'zh-CN': '是否为圆角按钮',
            'en-US': 'round',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为圆角按钮',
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
            'zh-CN': '是否为圆形按钮',
            'en-US': 'circle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为圆形按钮',
            'en-US': "determine whether it's a circle button",
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'dashed',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否是虚线按钮',
            'en-US': 'dashed',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否是虚线按钮',
            'en-US': "determine whether it's a dashed button",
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
            'zh-CN': '是否为加载中状态',
            'en-US': "Determine whether it's loading",
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为加载中状态',
            'en-US': "determine whether it's loading",
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'loadingIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义加载中状态图标组件',
            'en-US': 'loadingIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义加载中状态图标组件',
            'en-US': 'customize loading icon component',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '按钮是否为禁用状态',
            'en-US': 'Disable the button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '按钮是否为禁用状态',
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
      {
        name: 'autofocus',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'autofocus',
            'en-US': 'autofocus',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生 autofocus 属性',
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
      {
        name: 'autoInsertSpace',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '两个中文字符之间自动插入空格',
            'en-US': 'autoInsertSpace',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '两个中文字符之间自动插入空格(仅当文本长度为 2 且所有字符均为中文时才生效)',
            'en-US':
              'automatically insert a space between two chinese characters(this will only take effect when the text length is 2 and all characters are in Chinese.)',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'color',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义按钮颜色',
            'en-US': 'Custom button color',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '自定义按钮颜色, 并自动计算 hover 和 active 触发后的颜色自 2.13.7 起，支持 link/text 按钮。',
            'en-US':
              'custom button color, automatically calculate hover and active color. Works with link/text buttons since ^(2.13.7)',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
      },
      {
        name: 'dark',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'dark 模式',
            'en-US': 'Dark mode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'dark 模式, 意味着自动设置 color 为 dark 模式的颜色',
            'en-US':
              'dark mode, which automatically converts color to dark mode colors',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'tag',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义元素标签',
            'en-US': 'Custom element tag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义元素标签',
            'en-US': 'custom element tag',
          },
        },
        setter: 'StringSetter',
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
