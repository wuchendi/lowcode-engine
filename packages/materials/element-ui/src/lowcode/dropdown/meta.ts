import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (dropdown); see https://element.eleme.cn/#/zh-CN/component/dropdown
const meta = {
  componentName: 'ElDropdown',
  title: {
    type: 'i18n',
    'zh-CN': '下拉菜单',
    'en-US': 'Dropdown',
  },
  description: {
    type: 'i18n',
    'zh-CN': '将动作或菜单折叠到下拉菜单中。',
    'en-US': 'Toggleable menu for displaying lists of links and actions.',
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
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '菜单按钮类型',
            'en-US': 'Menu button type',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '菜单按钮类型，同 Button 组件(只在split-button为 true 的情况下有效)',
            'en-US':
              'menu button type, refer to Button Component, only works when split-button is true',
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
            'zh-CN': '菜单尺寸',
            'en-US': 'Menu size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '菜单尺寸，在split-button为 true 的情况下也对触发按钮生效',
            'en-US': 'menu size, also works on the split button',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'medium',
                value: 'medium',
              },
              {
                title: 'small',
                value: 'small',
              },
              {
                title: 'mini',
                value: 'mini',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'splitButton',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下拉触发元素呈现为按钮组',
            'en-US': 'splitButton',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉触发元素呈现为按钮组',
            'en-US': 'whether a button group is displayed',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
            'en-US': 'placement of pop menu',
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
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'bottom-end',
      },
      {
        name: 'trigger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '触发下拉的行为',
            'en-US': 'How to trigger',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '触发下拉的行为',
            'en-US': 'how to trigger',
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
        name: 'hideOnClick',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在点击菜单项后隐藏菜单',
            'en-US': 'hideOnClick',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在点击菜单项后隐藏菜单',
            'en-US': 'whether to hide menu after clicking menu-item',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'showTimeout',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '展开下拉菜单的延时',
            'en-US': 'showTimeout',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '展开下拉菜单的延时（仅在 trigger 为 hover 时有效）',
            'en-US':
              'Delay time before show a dropdown (only works when trigger is hover)',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 250,
      },
      {
        name: 'hideTimeout',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '收起下拉菜单的延时',
            'en-US': 'hideTimeout',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '收起下拉菜单的延时（仅在 trigger 为 hover 时有效）',
            'en-US':
              'Delay time before hide a dropdown (only works when trigger is hover)',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 150,
      },
      {
        name: 'tabindex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tabindex',
            'en-US': 'Tabindex of Dropdown',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Dropdown 组件的 tabindex',
            'en-US': 'tabindex of Dropdown',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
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
            'en-US': 'whether the Dropdown is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'dropdown',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下拉列表',
            'en-US': 'dropdown',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉列表，通常是  组件',
            'en-US': 'content of the Dropdown Menu, usually a  element',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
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
            'zh-CN': 'split-button 为 true 时，点击左侧按钮的回调',
            'en-US':
              'if split-button is true, triggers when left button is clicked',
          },
          template:
            "onClick(extParams) {\n  // if split-button is true, triggers when left button is clicked\n  console.log('onClick', extParams)\n}",
        },
        {
          name: 'onCommand',
          description: {
            type: 'i18n',
            'zh-CN': '点击菜单项触发的事件回调',
            'en-US': 'triggers when a dropdown item is clicked',
          },
          template:
            "onCommand(extParams) {\n  // triggers when a dropdown item is clicked\n  console.log('onCommand', extParams)\n}",
        },
        {
          name: 'onVisible-change',
          description: {
            type: 'i18n',
            'zh-CN': '下拉框出现/隐藏时触发',
            'en-US': 'triggers when the dropdown appears/disappears',
          },
          template:
            "onVisibleChange(extParams) {\n  // triggers when the dropdown appears/disappears\n  console.log('onVisibleChange', extParams)\n}",
        },
      ],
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
        'zh-CN': '下拉菜单',
        'en-US': 'Dropdown',
      },
      screenshot: './screenshots/dropdown.webp',
      schema: {
        componentName: 'ElDropdown',
        props: {
          dropdown: {
            type: 'JSSlot',
            value: [
              {
                componentName: 'ElDropdownMenu',
                props: {},
                children: [
                  {
                    componentName: 'ElDropdownItem',
                    props: {},
                    children: '菜单一',
                  },
                  {
                    componentName: 'ElDropdownItem',
                    props: {},
                    children: '菜单二',
                  },
                ],
              },
            ],
          },
        },
        children: [
          {
            componentName: 'ElButton',
            props: {},
            children: '下拉菜单',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
