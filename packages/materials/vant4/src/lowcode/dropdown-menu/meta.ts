import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (dropdown-menu); see https://vant-ui.github.io/vant/#/zh-CN/dropdown-menu
const meta = {
  componentName: 'VanDropdownMenu',
  title: {
    type: 'i18n',
    'zh-CN': '下拉菜单',
    'en-US': 'DropdownMenu',
  },
  description: {
    type: 'i18n',
    'zh-CN': '向下弹出的菜单列表。',
    'en-US': 'The menu list that pops down downwards.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '反馈组件',
    'en-US': 'Action Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/dropdown-menu',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'activeColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '菜单标题和选项的选中态颜色',
            'en-US': 'activeColor',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '菜单标题和选项的选中态颜色',
            'en-US': 'Active color of title and option',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#1989fa',
      },
      {
        name: 'direction',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '菜单展开方向',
            'en-US': 'Expand direction',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '菜单展开方向，可选值为up',
            'en-US': 'Expand direction, can be set to up',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'down',
      },
      {
        name: 'zIndex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '菜单栏 z-index 层级',
            'en-US': 'Z-index of menu item',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '菜单栏 z-index 层级',
            'en-US': 'z-index of menu item',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
        defaultValue: '10',
      },
      {
        name: 'duration',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '动画时长',
            'en-US': 'Transition duration',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '动画时长，单位秒，设置为 0 可以禁用动画',
            'en-US': 'Transition duration, unit second',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
        defaultValue: '0.2',
      },
      {
        name: 'overlay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示遮罩层',
            'en-US': 'Whether to show overlay',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示遮罩层',
            'en-US': 'Whether to show overlay',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'closeOnClickOverlay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在点击遮罩层后关闭菜单',
            'en-US': 'closeOnClickOverlay',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在点击遮罩层后关闭菜单',
            'en-US': 'Whether to close when overlay is clicked',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'closeOnClickOutside',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在点击外部元素后关闭菜单',
            'en-US': 'closeOnClickOutside',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在点击外部元素后关闭菜单',
            'en-US': 'Whether to close when outside is clicked',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'swipeThreshold',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '滚动阈值',
            'en-US': 'swipeThreshold',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '滚动阈值，选项数量超过阈值且总宽度超过菜单栏宽度时，可以横向滚动',
            'en-US':
              'Horizontal scrolling is allowed when the number of items exceeds the threshold and the total width exceeds the width of the menu.',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'autoLocate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'autoLocate',
            'en-US': 'autoLocate',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当祖先元素设置了 transform 时，自动调整下拉菜单的位置',
            'en-US':
              'When the ancestor element is set with a transform, the position of the dropdown menu will be automatically adjusted.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
        'zh-CN': '下拉菜单',
        'en-US': 'DropdownMenu',
      },
      screenshot: './screenshots/dropdown-menu.webp',
      schema: {
        componentName: 'VanDropdownMenu',
        children: [
          {
            componentName: 'VanDropdownItem',
            props: {
              title: '筛选',
              options: [
                {
                  text: '全部',
                  value: 0,
                },
                {
                  text: '新款',
                  value: 1,
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
