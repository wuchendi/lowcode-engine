import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (dropdown); see https://ant.design/components/dropdown-cn
const meta = {
  componentName: 'Dropdown',
  title: {
    type: 'i18n',
    'zh-CN': '下拉菜单',
    'en-US': 'Dropdown',
  },
  description: {
    type: 'i18n',
    'zh-CN': '向下弹出的列表。',
    'en-US': 'A dropdown list.',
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
  docUrl: 'https://ant.design/components/dropdown-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'arrow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下拉框箭头是否显示',
            'en-US': 'arrow',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉框箭头是否显示',
            'en-US': 'Whether the dropdown arrow should be visible',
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
        name: 'autoAdjustOverflow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下拉框被遮挡时自动调整位置',
            'en-US': 'autoAdjustOverflow',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉框被遮挡时自动调整位置',
            'en-US':
              'Whether to adjust dropdown placement automatically when dropdown is off screen',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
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
            'en-US': 'Whether the dropdown menu is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'destroyOnHidden',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'destroyOnHidden',
            'en-US': 'destroyOnHidden',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '关闭后是否销毁 Dropdown',
            'en-US': 'Whether destroy dropdown when hidden',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'popupRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义弹出框内容',
            'en-US': 'Customize popup content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义弹出框内容',
            'en-US': 'Customize popup content',
          },
        },
        setter: [
          {
            componentName: 'FunctionSetter',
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
        name: 'getPopupContainer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '菜单渲染父节点',
            'en-US': 'getPopupContainer',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '菜单渲染父节点。默认渲染到 body 上，如果你遇到菜单滚动定位问题，试试修改为滚动的区域，并相对其定位。示例',
            'en-US':
              'To set the container of the dropdown menu. The default is to create a div element in body, but you can reset it to the scrolling area and make a relative reposition. Example on CodePen',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'menu',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '菜单配置项',
            'en-US': 'The menu props',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '菜单配置项',
            'en-US': 'The menu props',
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
            'en-US': 'Placement of popup menu',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '菜单弹出位置：top topLeft topRight bottom bottomLeft bottomRight left leftTop leftBottom right rightTop rightBottom',
            'en-US':
              'Placement of popup menu: top topLeft topRight bottom bottomLeft bottomRight left leftTop leftBottom right rightTop rightBottom',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'bottomLeft',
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
            'zh-CN': '触发下拉的行为，移动端不支持 hover',
            'en-US':
              "The trigger mode which executes the dropdown action. Note that hover can't be used on touchscreens",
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
        name: 'open',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '菜单是否显示',
            'en-US': 'open',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '菜单是否显示',
            'en-US': 'Whether the dropdown menu is currently open',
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
          name: 'onOpenChange',
          description: {
            type: 'i18n',
            'zh-CN': '菜单显示状态改变时调用',
            'en-US': 'Called when the open state is changed',
          },
          template:
            "onOpenChange(...args) {\n  // Called when the open state is changed\n  console.log('onOpenChange', ...args)\n}",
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
        componentName: 'Dropdown',
        props: {
          menu: {
            items: [
              {
                key: '1',
                label: '菜单一',
              },
            ],
          },
        },
        children: [
          {
            componentName: 'Button',
            props: {},
            children: '下拉菜单',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
