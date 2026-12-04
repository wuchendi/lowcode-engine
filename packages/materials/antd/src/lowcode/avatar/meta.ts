import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (avatar); see https://ant.design/components/avatar-cn
const meta = {
  componentName: 'Avatar',
  title: '头像',
  group: 'Ant Design 组件',
  category: '数据展示',
  docUrl: 'https://ant.design/components/avatar-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'alt',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图像无法显示时的替代文本',
            'en-US': 'alt',
          },
          tip: '图像无法显示时的替代文本',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'gap',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'gap',
            'en-US': 'gap',
          },
          tip: '字符类型距离左右两侧边界单位像素',
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 4,
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '头像的自定义图标',
            'en-US': 'icon',
          },
          tip: '设置头像的自定义图标',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
        supportVariable: true,
      },
      {
        name: 'shape',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定头像的形状',
            'en-US': 'shape',
          },
          tip: '指定头像的形状',
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'circle',
                value: 'circle',
              },
              {
                title: 'square',
                value: 'square',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'circle',
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '头像的大小',
            'en-US': 'size',
          },
          tip: '设置头像的大小',
        },
        setter: [
          {
            componentName: 'RadioGroupSetter',
            props: {
              options: [
                {
                  title: 'large',
                  value: 'large',
                },
                {
                  title: 'medium',
                  value: 'medium',
                },
                {
                  title: 'small',
                  value: 'small',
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
        defaultValue: 'medium',
      },
      {
        name: 'src',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'src',
            'en-US': 'src',
          },
          tip: '图片类头像的资源地址或者图片元素',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
        supportVariable: true,
      },
      {
        name: 'srcSet',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图片类头像响应式资源地址',
            'en-US': 'srcSet',
          },
          tip: '设置图片类头像响应式资源地址',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'draggable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图片是否允许拖动',
            'en-US': 'draggable',
          },
          tip: '图片是否允许拖动',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'crossOrigin',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'CORS 属性设置',
            'en-US': 'crossOrigin',
          },
          tip: 'CORS 属性设置',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onError',
          description:
            '图片加载失败的事件，返回 false 会关闭组件默认的 fallback 行为',
          template:
            "onError(...args) {\n  // 图片加载失败的事件，返回 false 会关闭组件默认的 fallback 行为\n  console.log('onError', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '头像',
      screenshot: './screenshots/avatar.webp',
      schema: {
        componentName: 'Avatar',
        props: {},
        children: 'U',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
