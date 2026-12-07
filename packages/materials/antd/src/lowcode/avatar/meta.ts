import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (avatar); see https://ant.design/components/avatar-cn
const meta = {
  componentName: 'Avatar',
  title: {
    type: 'i18n',
    'zh-CN': '头像',
    'en-US': 'Avatar',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用来代表用户或事物，支持图片、图标或字符展示。',
    'en-US':
      'Used to represent users or things, supporting the display of images, icons, or characters.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data Display',
  },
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
          tip: {
            type: 'i18n',
            'zh-CN': '图像无法显示时的替代文本',
            'en-US':
              'This attribute defines the alternative text describing the image',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '字符类型距离左右两侧边界单位像素',
            'en-US': 'Letter type unit distance between left and right sides',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '设置头像的自定义图标',
            'en-US': 'Custom icon type for an icon avatar',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd',
              component: 'Icon',
              nameProp: 'type',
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
        name: 'shape',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定头像的形状',
            'en-US': 'The shape of avatar',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定头像的形状',
            'en-US': 'The shape of avatar',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '设置头像的大小',
            'en-US': 'The size of the avatar',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '图片类头像的资源地址或者图片元素',
            'en-US':
              'The address of the image for an image avatar or image element',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '设置图片类头像响应式资源地址',
            'en-US':
              'A list of sources to use for different screen resolutions',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '图片是否允许拖动',
            'en-US': 'Whether the picture is allowed to be dragged',
          },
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
            'en-US': 'CORS settings attributes',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'CORS 属性设置',
            'en-US': 'CORS settings attributes',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'anonymous',
                value: 'anonymous',
              },
              {
                title: 'use-credentials',
                value: 'use-credentials',
              },
            ],
          },
        },
        supportVariable: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onError',
          description: {
            type: 'i18n',
            'zh-CN':
              '图片加载失败的事件，返回 false 会关闭组件默认的 fallback 行为',
            'en-US':
              'Handler when img load error, return false to prevent default fallback behavior',
          },
          template:
            "onError(...args) {\n  // Handler when img load error, return false to prevent default fallback behavior\n  console.log('onError', ...args)\n}",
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
        'zh-CN': '头像',
        'en-US': 'Avatar',
      },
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
