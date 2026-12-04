import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (dropdown); see https://ant.design/components/dropdown-cn
const meta = {
  componentName: 'Dropdown',
  title: '下拉菜单',
  group: 'Ant Design 组件',
  category: '导航',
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
          tip: '下拉框箭头是否显示',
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
          tip: '下拉框被遮挡时自动调整位置',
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
          tip: '菜单是否禁用',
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
          tip: '关闭后是否销毁 Dropdown',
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
            'en-US': 'popupRender',
          },
          tip: '自定义弹出框内容',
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
          tip: '菜单渲染父节点。默认渲染到 body 上，如果你遇到菜单滚动定位问题，试试修改为滚动的区域，并相对其定位。示例',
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
            'en-US': 'menu',
          },
          tip: '菜单配置项',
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
            'en-US': 'placement',
          },
          tip: '菜单弹出位置：top topLeft topRight bottom bottomLeft bottomRight left leftTop leftBottom right rightTop rightBottom',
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
          tip: '触发下拉的行为，移动端不支持 hover',
        },
        setter: 'JsonSetter',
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
          tip: '菜单是否显示',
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
          description: '菜单显示状态改变时调用',
          template:
            "onOpenChange(...args) {\n  // 菜单显示状态改变时调用\n  console.log('onOpenChange', ...args)\n}",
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
      title: '下拉菜单',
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
