import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (tag); see https://element.eleme.cn/#/zh-CN/component/tag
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/tag',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '类型',
            'en-US': 'Component type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '类型',
            'en-US': 'component type',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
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
            'zh-CN': '尺寸',
            'en-US': 'Tag size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '尺寸',
            'en-US': 'tag size',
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
        name: 'effect',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '主题',
            'en-US': 'Component theme',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '主题',
            'en-US': 'component theme',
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
            "onClick(extParams) {\n  // triggers when Tag is clicked\n  console.log('onClick', extParams)\n}",
        },
        {
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': '关闭 Tag 时触发的事件',
            'en-US': 'triggers when Tag is removed',
          },
          template:
            "onClose(extParams) {\n  // triggers when Tag is removed\n  console.log('onClose', extParams)\n}",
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
