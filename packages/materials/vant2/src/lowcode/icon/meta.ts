import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (icon); see https://vant-ui.github.io/vant/v2/#/zh-CN/icon
const meta = {
  componentName: 'VanIcon',
  title: {
    type: 'i18n',
    'zh-CN': '图标',
    'en-US': 'Icon',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '基于字体的图标集，可以通过 Icon 组件使用，也可以在其他组件中通过 icon 属性引用。',
    'en-US': 'Icon',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '基础组件',
    'en-US': 'Basic Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/v2/#/zh-CN/icon',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标名称或图片链接',
            'en-US': 'Icon name or URL',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标名称或图片链接',
            'en-US': 'Icon name or URL',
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
      },
      {
        name: 'dot',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示图标右上角小红点',
            'en-US': 'dot',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示图标右上角小红点',
            'en-US': 'Whether to show red dot',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'badge',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标右上角徽标的内容',
            'en-US': 'Content of the badge',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标右上角徽标的内容',
            'en-US': 'Content of the badge',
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
        name: 'color',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标颜色',
            'en-US': 'Icon color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标颜色',
            'en-US': 'Icon color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: 'inherit',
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
            'zh-CN': '图标大小，如 20px 2em，默认单位为px',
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
        defaultValue: 'inherit',
      },
      {
        name: 'classPrefix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '类名前缀',
            'en-US': 'ClassName prefix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '类名前缀，用于使用自定义图标',
            'en-US': 'ClassName prefix',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'van-icon',
      },
      {
        name: 'tag',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'HTML 标签',
            'en-US': 'HTML Tag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'HTML 标签',
            'en-US': 'HTML Tag',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'i',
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
            'zh-CN': '点击图标时触发',
            'en-US': 'Emitted when icon is clicked',
          },
          template:
            "onClick(extParams) {\n  // Emitted when icon is clicked\n  console.log('onClick', extParams)\n}",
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
        'zh-CN': '图标',
        'en-US': 'Icon',
      },
      screenshot: './screenshots/icon.webp',
      schema: {
        componentName: 'VanIcon',
        props: {
          name: 'chat-o',
          size: '24px',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
