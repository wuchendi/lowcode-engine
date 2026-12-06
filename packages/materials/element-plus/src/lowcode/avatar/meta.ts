import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (avatar); see https://element-plus.org/zh-CN/component/avatar.html
const meta = {
  componentName: 'ElAvatar',
  title: {
    type: 'i18n',
    'zh-CN': '头像',
    'en-US': 'Avatar',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      'Avatar 组件可以用来代表人物或对象，支持使用图片、图标或者文字作为 Avatar。',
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
  docUrl: 'https://element-plus.org/zh-CN/component/avatar.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'icon',
            'en-US': 'Representation type to icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'representation type to icon, more info on icon component.',
            'en-US':
              'representation type to icon, more info on icon component.',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'size',
            'en-US': 'Avatar size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'avatar size.',
            'en-US': 'avatar size.',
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
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'shape',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'shape',
            'en-US': 'Avatar shape',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'avatar shape.',
            'en-US': 'avatar shape.',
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
            'zh-CN': 'the source of the image for an image avatar.',
            'en-US': 'the source of the image for an image avatar.',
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
            'zh-CN': 'native attribute srcset of image avatar.',
            'en-US': 'native attribute srcset of image avatar.',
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
            'zh-CN': 'alt',
            'en-US': 'alt',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'native attribute alt of image avatar.',
            'en-US': 'native attribute alt of image avatar.',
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
            'zh-CN': 'fit',
            'en-US': 'fit',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'set how the image fit its container for an image avatar.',
            'en-US': 'set how the image fit its container for an image avatar.',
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
            'zh-CN': 'trigger when image load error.',
            'en-US': 'trigger when image load error.',
          },
          template:
            "onError(...args, extParams) {\n  // trigger when image load error.\n  console.log('onError', ...args)\n}",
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
        componentName: 'ElAvatar',
        children: 'U',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
