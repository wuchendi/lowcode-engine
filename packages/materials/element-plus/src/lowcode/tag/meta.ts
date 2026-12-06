import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (tag); see https://element-plus.org/zh-CN/component/tag.html
const meta = {
  componentName: 'ElTag',
  title: {
    type: 'i18n',
    'zh-CN': '标签',
    'en-US': 'Tag',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于标记和选择。',
    'en-US': 'Used for marking and selection.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/tag.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Tag 的类型',
            'en-US': 'Type of Tag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Tag 的类型',
            'en-US': 'type of Tag',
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
                title: 'info',
                value: 'info',
              },
              {
                title: 'warning',
                value: 'warning',
              },
              {
                title: 'danger',
                value: 'danger',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'primary',
      },
      {
        name: 'closable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否可关闭',
            'en-US': 'closable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否可关闭',
            'en-US': 'whether Tag can be removed',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'disableTransitions',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用渐变动画',
            'en-US': 'Whether to disable animations',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用渐变动画',
            'en-US': 'whether to disable animations',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'hit',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否有边框描边',
            'en-US': 'hit',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否有边框描边',
            'en-US': 'whether Tag has a highlighted border',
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
            'zh-CN': '背景色',
            'en-US': 'color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '背景色',
            'en-US': 'background color of the Tag',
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
            'zh-CN': 'Tag 的尺寸',
            'en-US': 'Size of Tag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Tag 的尺寸',
            'en-US': 'size of Tag',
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
        name: 'effect',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Tag 的主题',
            'en-US': 'Theme of Tag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Tag 的主题',
            'en-US': 'theme of Tag',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'dark',
                value: 'dark',
              },
              {
                title: 'light',
                value: 'light',
              },
              {
                title: 'plain',
                value: 'plain',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'light',
      },
      {
        name: 'round',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Tag 是否为圆角',
            'en-US': 'Whether Tag is rounded',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Tag 是否为圆角',
            'en-US': 'whether Tag is rounded',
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
      events: [
        {
          name: 'onClick',
          description: {
            type: 'i18n',
            'zh-CN': '点击 Tag 时触发的事件',
            'en-US': 'triggers when Tag is clicked',
          },
          template:
            "onClick(...args, extParams) {\n  // triggers when Tag is clicked\n  console.log('onClick', ...args)\n}",
        },
        {
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': '关闭 Tag 时触发的事件',
            'en-US': 'triggers when Tag is removed',
          },
          template:
            "onClose(...args, extParams) {\n  // triggers when Tag is removed\n  console.log('onClose', ...args)\n}",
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
        'zh-CN': '标签',
        'en-US': 'Tag',
      },
      screenshot: './screenshots/tag.webp',
      schema: {
        componentName: 'ElTag',
        props: {},
        children: '标签',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
