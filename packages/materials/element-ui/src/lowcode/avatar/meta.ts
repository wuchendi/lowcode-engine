import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (avatar); see https://element.eleme.cn/#/zh-CN/component/avatar
const meta = {
  componentName: 'ElAvatar',
  title: {
    type: 'i18n',
    'zh-CN': '头像',
    'en-US': 'Avatar avatar',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用图标、图片或者字符的形式展示用户或事物信息。',
    'en-US':
      'Avatars can be used to represent people or objects. It supports images, Icons, or characters.',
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/avatar',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '头像的图标类型',
            'en-US': 'Representation type to Icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置头像的图标类型，参考 Icon 组件',
            'en-US':
              'set representation type to Icon, more info on Icon Component',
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
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '头像的大小',
            'en-US': 'Avatar size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置头像的大小',
            'en-US': 'set avatar size',
          },
        },
        setter: [
          {
            componentName: 'RadioGroupSetter',
            props: {
              options: [
                {
                  title: 'number',
                  value: 'number',
                },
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
        ],
        supportVariable: true,
        defaultValue: 'large',
      },
      {
        name: 'shape',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '头像的形状',
            'en-US': 'Avatar shape',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置头像的形状',
            'en-US': 'set avatar shape',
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
        name: 'src',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图片头像的资源地址',
            'en-US': 'src',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图片头像的资源地址',
            'en-US': 'the address of the image for an image avatar',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'srcSet',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'srcSet',
            'en-US': 'srcSet',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '以逗号分隔的一个或多个字符串列表表明一系列用户代理使用的可能的图像',
            'en-US':
              'A list of one or more strings separated by commas indicating a set of possible image sources for the user agent to use',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'alt',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '描述图像的替换文本',
            'en-US': 'alt',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '描述图像的替换文本',
            'en-US':
              'This attribute defines an alternative text description of the image',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'fit',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当展示类型为图片的时候',
            'en-US': 'fit',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当展示类型为图片的时候，设置图片如何适应容器框',
            'en-US': 'set how the image fit its container for an image avatar',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'fill',
                value: 'fill',
              },
              {
                title: 'contain',
                value: 'contain',
              },
              {
                title: 'cover',
                value: 'cover',
              },
              {
                title: 'none',
                value: 'none',
              },
              {
                title: 'scale-down',
                value: 'scale-down',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'cover',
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
              '图片类头像加载失败的回调， 返回 false 会关闭组件默认的 fallback 行为',
            'en-US':
              'handler when img load error, return false to prevent default fallback behavior',
          },
          template:
            "onError(extParams) {\n  // handler when img load error, return false to prevent default fallback behavior\n  console.log('onError', extParams)\n}",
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
        'en-US': 'Avatar avatar',
      },
      screenshot: './screenshots/avatar.webp',
      schema: {
        componentName: 'ElAvatar',
        children: 'U',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
