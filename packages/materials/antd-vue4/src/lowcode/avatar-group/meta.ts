import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (avatar); see https://antdv.com/components/avatar-cn
const meta = {
  componentName: 'AAvatarGroup',
  title: {
    type: 'i18n',
    'zh-CN': '头像 AvatarGroup',
    'en-US': 'Avatar AvatarGroup',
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
  docUrl: 'https://antdv.com/components/avatar-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'maxCount',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '显示的最大头像个数',
            'en-US': 'Max avatars to show',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '显示的最大头像个数',
            'en-US': 'Max avatars to show',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'maxPopoverPlacement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '多余头像气泡弹出位置',
            'en-US': 'maxPopoverPlacement',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '多余头像气泡弹出位置',
            'en-US': 'The placement of excess avatar Popover',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'top',
                value: 'top',
              },
              {
                title: 'bottom',
                value: 'bottom',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'top',
      },
      {
        name: 'maxPopoverTrigger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'maxPopoverTrigger',
            'en-US': 'maxPopoverTrigger',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置多余头像 Popover 的触发方式',
            'en-US': 'Set the trigger of excess avatar Popover',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'hover',
                value: 'hover',
              },
              {
                title: 'focus',
                value: 'focus',
              },
              {
                title: 'click',
                value: 'click',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'hover',
      },
      {
        name: 'maxStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '多余头像样式',
            'en-US': 'maxStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '多余头像样式',
            'en-US': 'The style of excess avatar style',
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
                  title: 'small',
                  value: 'small',
                },
                {
                  title: 'default',
                  value: 'default',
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
        defaultValue: 'default',
      },
      {
        name: 'shape',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '头像的形状',
            'en-US': 'shape',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置头像的形状',
            'en-US': 'The shape of the avatar',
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
        'zh-CN': '头像 AvatarGroup',
        'en-US': 'Avatar AvatarGroup',
      },
      screenshot: './screenshots/avatar-group.webp',
      schema: {
        componentName: 'AAvatarGroup',
        children: [
          {
            componentName: 'AAvatar',
            props: {},
            children: 'A',
          },
          {
            componentName: 'AAvatar',
            props: {},
            children: 'B',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
