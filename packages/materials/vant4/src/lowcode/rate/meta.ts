import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (rate); see https://vant-ui.github.io/vant/#/zh-CN/rate
const meta = {
  componentName: 'VanRate',
  title: {
    type: 'i18n',
    'zh-CN': '评分',
    'en-US': 'Rate',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于对事物进行评级操作。',
    'en-US': 'The rate component is used for rating things.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '表单组件',
    'en-US': 'Form Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/rate',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前分值',
            'en-US': 'Current rate',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前分值',
            'en-US': 'Current rate',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'count',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标总数',
            'en-US': 'Count',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标总数',
            'en-US': 'Count',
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
        defaultValue: '5',
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标大小',
            'en-US': 'Icon size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标大小，默认单位为px',
            'en-US': 'Icon size',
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
        defaultValue: '20px',
      },
      {
        name: 'gutter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标间距',
            'en-US': 'Icon gutter',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标间距，默认单位为px',
            'en-US': 'Icon gutter',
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
        defaultValue: '4px',
      },
      {
        name: 'color',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选中时的颜色',
            'en-US': 'Selected color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选中时的颜色',
            'en-US': 'Selected color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#ee0a24',
      },
      {
        name: 'voidColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '未选中时的颜色',
            'en-US': 'Void color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '未选中时的颜色',
            'en-US': 'Void color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#c8c9cc',
      },
      {
        name: 'disabledColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁用时的颜色',
            'en-US': 'Disabled color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁用时的颜色',
            'en-US': 'Disabled color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#c8c9cc',
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选中时的图标名称或图片链接',
            'en-US': 'Selected icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选中时的图标名称或图片链接，等同于 Icon 组件的 name 属性',
            'en-US': 'Selected icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'vant',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 'star',
      },
      {
        name: 'voidIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '未选中时的图标名称或图片链接',
            'en-US': 'Void icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '未选中时的图标名称或图片链接，等同于 Icon 组件的 name 属性',
            'en-US': 'Void icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'vant',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 'star-o',
      },
      {
        name: 'iconPrefix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标类名前缀',
            'en-US': 'Icon className prefix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标类名前缀，等同于 Icon 组件的 class-prefix 属性',
            'en-US': 'Icon className prefix',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'van-icon',
      },
      {
        name: 'allowHalf',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否允许半选',
            'en-US': 'allowHalf',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否允许半选',
            'en-US': 'Whether to allow half star',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'clearable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否允许再次点击后清除',
            'en-US': 'clearable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否允许再次点击后清除',
            'en-US': 'Whether to allow clear when click again',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'readonly',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为只读状态',
            'en-US': 'Whether to be readonly',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为只读状态，只读状态下无法修改评分',
            'en-US': 'Whether to be readonly',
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
            'zh-CN': '是否禁用评分',
            'en-US': 'Whether to disable rate',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用评分',
            'en-US': 'Whether to disable rate',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'touchable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否可以通过滑动手势选择评分',
            'en-US': 'touchable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否可以通过滑动手势选择评分',
            'en-US': 'Whether to allow select rate by touch gesture',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '当前分值变化时触发的事件',
            'en-US': 'Emitted when rate changed',
          },
          template:
            "onChange(extParams) {\n  // Emitted when rate changed\n  console.log('onChange', extParams)\n}",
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
        'zh-CN': '评分',
        'en-US': 'Rate',
      },
      screenshot: './screenshots/rate.webp',
      schema: {
        componentName: 'VanRate',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
