import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (dropdown); see https://element.eleme.cn/#/zh-CN/component/dropdown
const meta = {
  componentName: 'ElDropdownItem',
  title: {
    type: 'i18n',
    'zh-CN': '下拉菜单 DropdownItem',
    'en-US': 'Dropdown DropdownItem',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '导航组件',
    'en-US': 'Navigation',
  },
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/dropdown',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'command',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指令',
            'en-US': 'command',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指令',
            'en-US':
              "a command to be dispatched to Dropdown's command callback",
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁用',
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁用',
            'en-US': 'whether the item is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'divided',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '显示分割线',
            'en-US': 'divided',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '显示分割线',
            'en-US': 'whether a divider is displayed',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标类名',
            'en-US': 'Icon class name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标类名',
            'en-US': 'icon class name',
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
    ],
    supports: {
      style: true,
      className: true,
      events: [],
      loop: true,
      condition: true,
    },
    component: {
      nestingRule: {
        parentWhitelist: ['ElDropdownMenu'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '下拉菜单 DropdownItem',
        'en-US': 'Dropdown DropdownItem',
      },
      screenshot: './screenshots/dropdown-item.webp',
      schema: {
        componentName: 'ElDropdownItem',
        props: {},
        children: '下拉菜单',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
