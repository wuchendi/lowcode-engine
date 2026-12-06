import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (dropdown); see https://element-plus.org/zh-CN/component/dropdown.html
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
  docUrl: 'https://element-plus.org/zh-CN/component/dropdown.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'command',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'command',
            'en-US': 'command',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '派发到command回调函数的指令参数',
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
            'zh-CN': '是否禁用',
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用',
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
            'zh-CN': '是否显示分隔符',
            'en-US': 'divided',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示分隔符',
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
            'zh-CN': '自定义图标',
            'en-US': 'Custom icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义图标',
            'en-US': 'custom icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element-plus',
              component: 'ElSvgIcon',
              nameProp: 'name',
              wrapper: 'ElIcon',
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
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'ElDropdownItem',
        props: {},
        children: '下拉菜单',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
