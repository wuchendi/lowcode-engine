import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (dropdown); see https://antdv.com/components/dropdown-cn
const meta = {
  componentName: 'ADropdownButton',
  title: {
    type: 'i18n',
    'zh-CN': '下拉菜单 DropdownButton',
    'en-US': 'Dropdown DropdownButton',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '导航',
    'en-US': 'Navigation',
  },
  docUrl: 'https://antdv.com/components/dropdown-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '菜单是否禁用',
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '菜单是否禁用',
            'en-US': 'whether the dropdown menu is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '右侧的 icon',
            'en-US': 'Icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '右侧的 icon',
            'en-US': 'Icon (appears on the right)',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd',
              component: 'AIcon',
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
        ],
        supportVariable: true,
      },
      {
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '按钮载入状态',
            'en-US': 'loading',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置按钮载入状态',
            'en-US': 'Set the loading status of button',
          },
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'overlay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '菜单',
            'en-US': 'The dropdown menu',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '菜单',
            'en-US': 'the dropdown menu',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'placement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '菜单弹出位置',
            'en-US': 'Placement of pop menu',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '菜单弹出位置',
            'en-US':
              'placement of pop menu: bottomLeft bottom bottomRight topLeft top topRight',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'bottomLeft',
                value: 'bottomLeft',
              },
              {
                title: 'bottom',
                value: 'bottom',
              },
              {
                title: 'bottomRight',
                value: 'bottomRight',
              },
              {
                title: 'topLeft',
                value: 'topLeft',
              },
              {
                title: 'top',
                value: 'top',
              },
              {
                title: 'topRight',
                value: 'topRight',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'bottomLeft',
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '按钮大小',
            'en-US': 'Size of the button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '按钮大小，和 Button 一致',
            'en-US': 'size of the button, the same as Button',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'default',
      },
      {
        name: 'trigger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '触发下拉的行为',
            'en-US': 'trigger',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '触发下拉的行为',
            'en-US': 'the trigger mode which executes the drop-down action',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'StringSetter',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '按钮类型',
            'en-US': 'Type of the button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '按钮类型，和 Button 一致',
            'en-US': 'type of the button, the same as Button',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'default',
      },
      {
        name: 'v-model:open',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '菜单是否显示',
            'en-US': 'v-model:open',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '菜单是否显示',
            'en-US': 'whether the dropdown menu is open',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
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
            'zh-CN': '点击左侧按钮的回调，和 Button 一致',
            'en-US':
              'a callback function, the same as Button, which will be executed when you click the button on the left',
          },
          template:
            "onClick(extParams) {\n  // a callback function, the same as Button, which will be executed when you click the button on the left\n  console.log('onClick', extParams)\n}",
        },
        {
          name: 'onOpenChange',
          description: {
            type: 'i18n',
            'zh-CN':
              '菜单显示状态改变时调用，参数为 visible。点击菜单按钮导致的消失不会触发',
            'en-US':
              'a callback function takes an argument: open, is executed when the open state is changed. Not trigger when hidden by click item',
          },
          template:
            "onOpenChange(extParams) {\n  // a callback function takes an argument: open, is executed when the open state is changed. Not trigger when hidden by click item\n  console.log('onOpenChange', extParams)\n}",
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
        'zh-CN': '下拉菜单 DropdownButton',
        'en-US': 'Dropdown DropdownButton',
      },
      screenshot: './screenshots/dropdown-button.webp',
      schema: {
        componentName: 'ADropdownButton',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
