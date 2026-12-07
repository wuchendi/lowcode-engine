import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (space); see https://element-plus.org/zh-CN/component/space.html
const meta = {
  componentName: 'ElSpace',
  title: {
    type: 'i18n',
    'zh-CN': '间距',
    'en-US': 'Space',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '虽然我们拥有 Divider 组件，但很多时候我们需要不是一个被 Divider 组件 分割开的页面结构，因此我们会重复的使用很多的 Divider 组件，这在我们的开发效率上造成了一定的困扰。间距组件就是为了解决这种困扰应运而生的。',
    'en-US':
      'Even though we have Divider, but sometimes we need more than one Divider to split the elements apart, so we stack each elements upon Divider, but doing so not only makes our code ugly but also makes it difficult to maintain. Space is this kind of component provides us both productivity and elegance.',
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
  docUrl: 'https://element-plus.org/zh-CN/component/space.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'alignment',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '对齐的方式',
            'en-US': 'alignment',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '对齐的方式',
            'en-US': 'Controls the alignment of items',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'center',
                value: 'center',
              },
              {
                title: 'normal',
                value: 'normal',
              },
              {
                title: 'stretch',
                value: 'stretch',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'center',
      },
      {
        name: 'direction',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '排列的方向',
            'en-US': 'Placement direction',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '排列的方向',
            'en-US': 'Placement direction',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'vertical',
                value: 'vertical',
              },
              {
                title: 'horizontal',
                value: 'horizontal',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'horizontal',
      },
      {
        name: 'prefixCls',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'prefixCls',
            'en-US': 'Prefix for space-items',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '给 space-items 的类名前缀',
            'en-US': 'Prefix for space-items',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'spacer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '间隔符',
            'en-US': 'Spacer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '间隔符',
            'en-US': 'Spacer',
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
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '间隔大小',
            'en-US': 'Spacing size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '间隔大小',
            'en-US': 'Spacing size',
          },
        },
        setter: [
          {
            componentName: 'RadioGroupSetter',
            props: {
              options: [
                {
                  title: 'default',
                  value: 'default',
                },
                {
                  title: 'small',
                  value: 'small',
                },
                {
                  title: 'large',
                  value: 'large',
                },
              ],
            },
          },
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 'small',
      },
      {
        name: 'wrap',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否自动折行',
            'en-US': 'Auto wrapping',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置是否自动折行',
            'en-US': 'Auto wrapping',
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
            'zh-CN': '子元素是否填充父容器',
            'en-US': 'fill',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '子元素是否填充父容器',
            'en-US': 'Whether to fill the container',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'fillRatio',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '填充父容器的比例',
            'en-US': 'Ratio of fill',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '填充父容器的比例',
            'en-US': 'Ratio of fill',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 100,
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
        componentName: 'ElSpace',
        children: [
          {
            componentName: 'ElButton',
            props: {},
            children: '按钮一',
          },
          {
            componentName: 'ElButton',
            props: {},
            children: '按钮二',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
