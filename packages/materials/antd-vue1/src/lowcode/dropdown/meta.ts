import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (dropdown); see https://1x.antdv.com/components/dropdown-cn/
const meta = {
  componentName: 'ADropdown',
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
  docUrl: 'https://1x.antdv.com/components/dropdown-cn/',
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
              '菜单渲染父节点。默认渲染到 body 上，如果你遇到菜单滚动定位问题，试试修改为滚动的区域，并相对其定位。',
            'en-US':
              'to set the container of the dropdown menu. The default is to create a div element in body, you can reset it to the scrolling area and make a relative reposition. example',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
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
        name: 'overlayClassName',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下拉根元素的类名称',
            'en-US': 'overlayClassName',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉根元素的类名称',
            'en-US': 'Class name of the dropdown root element',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'overlayStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下拉根元素的样式',
            'en-US': 'overlayStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉根元素的样式',
            'en-US': 'Style of the dropdown root element',
          },
        },
        setter: 'JsonSetter',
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
            'zh-CN':
              '菜单弹出位置：bottomLeft bottomCenter bottomRight topLeft topCenter topRight',
            'en-US':
              'placement of pop menu: bottomLeft bottomCenter bottomRight topLeft topCenter topRight',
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
            'zh-CN': '触发下拉的行为, 移动端不支持 hover',
            'en-US':
              "the trigger mode which executes the drop-down action, hover doesn't work on mobile device",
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
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '菜单是否显示',
            'en-US': 'v-model',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '菜单是否显示',
            'en-US': 'whether the dropdown menu is visible',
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
          name: 'onVisibleChange',
          description: {
            type: 'i18n',
            'zh-CN': '菜单显示状态改变时调用，参数为 visible',
            'en-US':
              'a callback function takes an argument: visible, is executed when the visible state is changed',
          },
          template:
            "onVisibleChange(extParams) {\n  // a callback function takes an argument: visible, is executed when the visible state is changed\n  console.log('onVisibleChange', extParams)\n}",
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
        componentName: 'ADropdown',
        props: {
          overlay: {
            type: 'JSSlot',
            value: [
              {
                componentName: 'AMenu',
                props: {},
                children: [
                  {
                    componentName: 'AMenuItem',
                    props: {
                      key: '1',
                    },
                    children: '菜单一',
                  },
                  {
                    componentName: 'AMenuItem',
                    props: {
                      key: '2',
                    },
                    children: '菜单二',
                  },
                ],
              },
            ],
          },
        },
        children: [
          {
            componentName: 'AButton',
            props: {},
            children: '下拉菜单',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
