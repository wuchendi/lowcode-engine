import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (menu); see https://element-plus.org/zh-CN/component/menu.html
const meta = {
  componentName: 'ElSubMenu',
  title: {
    type: 'i18n',
    'zh-CN': '菜单 SubMenu',
    'en-US': 'Menu SubMenu',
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
  docUrl: 'https://element-plus.org/zh-CN/component/menu.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'index',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'index',
            'en-US': 'Unique identification',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'unique identification',
            'en-US': 'unique identification',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'popperClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '为 popper 添加类名',
            'en-US': 'popperClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '为 popper 添加类名',
            'en-US': 'custom class name for the popup menu',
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
            'zh-CN': 'popperStyle',
            'en-US': 'popperStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'custom style for the popup menu',
            'en-US': 'custom style for the popup menu',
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
        name: 'showTimeout',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '子菜单出现之前的延迟',
            'en-US': 'showTimeout',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '子菜单出现之前的延迟，(继承 menu 的 show-timeout 配置)',
            'en-US':
              'timeout before showing a sub-menu(inherit show-timeout of the menu by default.)',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'hideTimeout',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '子菜单消失之前的延迟',
            'en-US': 'hideTimeout',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '子菜单消失之前的延迟，(继承 menu 的 hide-timeout 配置)',
            'en-US':
              'timeout before hiding a sub-menu(inherit hide-timeout of the menu by default.)',
          },
        },
        setter: 'NumberSetter',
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
            'en-US': 'whether the sub-menu is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'teleported',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'teleported',
            'en-US': 'teleported',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否将弹出菜单挂载到 body 上，第一级SubMenu默认值为 true，其他SubMenus 的值为 false',
            'en-US':
              'whether popup menu is teleported to the body, the default is true for the level one SubMenu, false for other SubMenus',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'popperOffset',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '弹出窗口的偏移量',
            'en-US': 'Offset of the popper',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '弹出窗口的偏移量 (覆盖 popper的菜单)',
            'en-US': 'offset of the popper (overrides the popper of menu)',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'expandCloseIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'expandCloseIcon',
            'en-US': 'expandCloseIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '父菜单展开且子菜单关闭时的图标， expand-close-icon 和 expand-open-icon 需要一起配置才能生效',
            'en-US':
              'Icon when menu are expanded and submenu are closed, expand-close-icon and expand-open-icon need to be passed together to take effect',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'expandOpenIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'expandOpenIcon',
            'en-US': 'expandOpenIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '父菜单展开且子菜单打开时的图标， expand-open-icon 和 expand-close-icon 需要一起配置才能生效',
            'en-US':
              'Icon when menu are expanded and submenu are opened, expand-open-icon and expand-close-icon need to be passed together to take effect',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'collapseCloseIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'collapseCloseIcon',
            'en-US': 'collapseCloseIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '父菜单收起且子菜单关闭时的图标， collapse-close-icon 和 collapse-open-icon 需要一起配置才能生效',
            'en-US':
              'Icon when menu are collapsed and submenu are closed, collapse-close-icon and collapse-open-icon need to be passed together to take effect',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'collapseOpenIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'collapseOpenIcon',
            'en-US': 'collapseOpenIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '父菜单收起且子菜单打开时的图标， collapse-open-icon 和 collapse-close-icon 需要一起配置才能生效',
            'en-US':
              'Icon when menu are collapsed and submenu are opened, collapse-open-icon and collapse-close-icon need to be passed together to take effect',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义标题内容',
            'en-US': 'Customize title content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义标题内容',
            'en-US': 'customize title content',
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
      events: [],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
      nestingRule: {
        parentWhitelist: ['ElMenu', 'ElMenuItemGroup'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '菜单 SubMenu',
        'en-US': 'Menu SubMenu',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'ElSubMenu',
        props: {
          index: '',
        },
        children: '菜单',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
