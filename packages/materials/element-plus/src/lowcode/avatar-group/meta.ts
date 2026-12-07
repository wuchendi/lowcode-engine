import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (avatar); see https://element-plus.org/zh-CN/component/avatar.html
const meta = {
  componentName: 'ElAvatarGroup',
  title: {
    type: 'i18n',
    'zh-CN': '头像 AvatarGroup',
    'en-US': 'Avatar AvatarGroup',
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
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '控制头像组中的头像大小',
            'en-US': 'size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '控制头像组中的头像大小',
            'en-US': 'control the size of avatars in this avatar-group',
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
            'zh-CN': '控制头像组中的头像形状',
            'en-US': 'shape',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '控制头像组中的头像形状',
            'en-US': 'control the shape of avatars in this avatar-group',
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
        name: 'collapseAvatars',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否折叠头像',
            'en-US': 'Whether to collapse avatars',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否折叠头像',
            'en-US': 'whether to collapse avatars',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'collapseAvatarsTooltip',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'collapseAvatarsTooltip',
            'en-US': 'collapseAvatarsTooltip',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否在鼠标悬停折叠头像的文字时显示所有折叠头像。若要使用此功能， collapse-avatars 必须为 true',
            'en-US':
              'whether show all collapsed avatars when mouse hover text of the collapse-avatar. To use this, collapse-avatars must be true',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'maxCollapseAvatars',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'maxCollapseAvatars',
            'en-US': 'maxCollapseAvatars',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '需要显示的头像的最大数量若要使用此功能， collapse-avatars 必须为 true',
            'en-US':
              'the max avatars number to be shown. To use this, collapse-avatars must be true',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 1,
      },
      {
        name: 'effect',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tooltip 主题',
            'en-US': 'Tooltip theme',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'tooltip 主题，内置了 dark / light 两种',
            'en-US': 'tooltip theme, built-in theme: dark / light',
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
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'light',
      },
      {
        name: 'placement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tooltip 的位置',
            'en-US': 'Placement of tooltip',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'tooltip 的位置',
            'en-US': 'placement of tooltip',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'top',
                value: 'top',
              },
              {
                title: 'top-start',
                value: 'top-start',
              },
              {
                title: 'top-end',
                value: 'top-end',
              },
              {
                title: 'bottom',
                value: 'bottom',
              },
              {
                title: 'bottom-start',
                value: 'bottom-start',
              },
              {
                title: 'bottom-end',
                value: 'bottom-end',
              },
              {
                title: 'left',
                value: 'left',
              },
              {
                title: 'left-start',
                value: 'left-start',
              },
              {
                title: 'left-end',
                value: 'left-end',
              },
              {
                title: 'right',
                value: 'right',
              },
              {
                title: 'right-start',
                value: 'right-start',
              },
              {
                title: 'right-end',
                value: 'right-end',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'top',
      },
      {
        name: 'popperClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tooltip 的自定义类名',
            'en-US': 'popperClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'tooltip 的自定义类名',
            'en-US': 'custom class name for tooltip',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'popperStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tooltip 的自定义样式',
            'en-US': 'Custom style for tooltip',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'tooltip 的自定义样式',
            'en-US': 'custom style for tooltip',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'collapseClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'collapseClass',
            'en-US': 'collapseClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'collapse-avatar 的自定义类名',
            'en-US': 'custom class name for the collapse-avatar',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'collapseStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'collapseStyle',
            'en-US': 'collapseStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'collapse-avatar 的自定义样式',
            'en-US': 'custom style for the collapse-avatar',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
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
      noPlaceholder: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '头像 AvatarGroup',
        'en-US': 'Avatar AvatarGroup',
      },
      screenshot: './screenshots/avatar-group.webp',
      schema: {
        componentName: 'ElAvatarGroup',
        children: [
          {
            componentName: 'ElAvatar',
            props: {},
            children: 'A',
          },
          {
            componentName: 'ElAvatar',
            props: {},
            children: 'B',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
