import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (avatar); see https://ant.design/components/avatar-cn
const meta = {
  componentName: 'Avatar.Group',
  title: {
    type: 'i18n',
    'zh-CN': '头像 Group',
    'en-US': 'Avatar Group',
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
        name: 'max',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '最多显示相关配置',
            'en-US': 'max',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置最多显示相关配置',
            'en-US': 'Set maximum display related configurations',
          },
        },
        setter: 'JsonSetter',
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
        'zh-CN': '头像 Group',
        'en-US': 'Avatar Group',
      },
      screenshot: './screenshots/avatar-group.webp',
      schema: {
        componentName: 'Avatar.Group',
        props: {},
        children: [
          {
            componentName: 'Avatar',
            props: {},
            children: 'A',
          },
          {
            componentName: 'Avatar',
            props: {},
            children: 'B',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
