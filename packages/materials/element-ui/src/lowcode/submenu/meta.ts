import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (menu); see https://element.eleme.cn/#/zh-CN/component/menu
const meta = {
  componentName: 'ElSubmenu',
  title: {
    type: 'i18n',
    'zh-CN': '导航菜单 Submenu',
    'en-US': 'NavMenu Submenu',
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/menu',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'index',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '唯一标志',
            'en-US': 'Unique identification',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '唯一标志',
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
            'zh-CN': '弹出菜单的自定义类名',
            'en-US': 'popperClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '弹出菜单的自定义类名',
            'en-US': 'custom class name for the popup menu',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'showTimeout',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'showTimeout',
            'en-US': 'showTimeout',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '展开 sub-menu 的延时',
            'en-US': 'timeout before showing a sub-menu',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 300,
      },
      {
        name: 'hideTimeout',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'hideTimeout',
            'en-US': 'hideTimeout',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '收起 sub-menu 的延时',
            'en-US': 'timeout before hiding a sub-menu',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 300,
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
        name: 'popperAppendToBody',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popperAppendToBody',
            'en-US': 'popperAppendToBody',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否将弹出菜单插入至 body 元素。在菜单的定位出现问题时，可尝试修改该属性',
            'en-US':
              'whether to append the popup menu to body. If the positioning of the menu is wrong, you can try setting this prop',
          },
        },
        setter: 'BoolSetter',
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
        'zh-CN': '导航菜单 Submenu',
        'en-US': 'NavMenu Submenu',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'ElSubmenu',
        props: {
          index: '',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
