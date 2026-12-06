import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (tooltip); see https://element.eleme.cn/#/zh-CN/component/tooltip
const meta = {
  componentName: 'ElTooltip',
  title: {
    type: 'i18n',
    'zh-CN': '文字提示',
    'en-US': 'Tooltip',
  },
  description: {
    type: 'i18n',
    'zh-CN': '常用于展示鼠标 hover 时的提示信息。',
    'en-US': 'Display prompt information for mouse hover.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '其他',
    'en-US': 'Others',
  },
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/tooltip',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'effect',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认提供的主题',
            'en-US': 'Tooltip theme',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认提供的主题',
            'en-US': 'Tooltip theme',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'dark',
                value: 'dark',
              },
              {
                title: 'light',
                value: 'light',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'dark',
      },
      {
        name: 'content',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '显示的内容',
            'en-US': 'Display content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '显示的内容，也可以通过 slot#content 传入 DOM',
            'en-US': 'display content, can be overridden by slot#content',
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
            'zh-CN': 'Tooltip 的出现位置',
            'en-US': 'Position of Tooltip',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Tooltip 的出现位置',
            'en-US': 'position of Tooltip',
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
              {
                title: 'left',
                value: 'left',
              },
              {
                title: 'left-start',
                value: 'left-start',
              },
              {
                title: 'left-end',
                value: 'left-end',
              },
              {
                title: 'right',
                value: 'right',
              },
              {
                title: 'right-start',
                value: 'right-start',
              },
              {
                title: 'right-end',
                value: 'right-end',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'bottom',
      },
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '状态是否可见',
            'en-US': 'Visibility of Tooltip',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '状态是否可见',
            'en-US': 'visibility of Tooltip',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Tooltip 是否可用',
            'en-US': 'Whether Tooltip is disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Tooltip 是否可用',
            'en-US': 'whether Tooltip is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'offset',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '出现位置的偏移量',
            'en-US': 'Offset of the Tooltip',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '出现位置的偏移量',
            'en-US': 'offset of the Tooltip',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'transition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '定义渐变动画',
            'en-US': 'Animation name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '定义渐变动画',
            'en-US': 'animation name',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'el-fade-in-linear',
      },
      {
        name: 'visibleArrow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'visibleArrow',
            'en-US': 'visibleArrow',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示 Tooltip 箭头，更多参数可见Vue-popper',
            'en-US':
              'whether an arrow is displayed. For more information, check Vue-popper page',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'popperOptions',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popper.js 的参数',
            'en-US': 'Popper',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'popper.js 的参数',
            'en-US': 'popper.js parameters',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'openDelay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '延迟出现',
            'en-US': 'Delay of appearance',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '延迟出现，单位毫秒',
            'en-US': 'delay of appearance, in millisecond',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'manual',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '手动控制模式',
            'en-US': 'manual',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '手动控制模式，设置为 true 后，mouseenter 和 mouseleave 事件将不会生效',
            'en-US':
              "whether to control Tooltip manually. mouseenter and mouseleave won't have effects if set to true",
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'popperClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popperClass',
            'en-US': 'popperClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '为 Tooltip 的 popper 添加类名',
            'en-US': "custom class name for Tooltip's popper",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'enterable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'enterable',
            'en-US': 'enterable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '鼠标是否可进入到 tooltip 中',
            'en-US': 'whether the mouse can enter the tooltip',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'hideAfter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'hideAfter',
            'en-US': 'hideAfter',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'Tooltip 出现后自动隐藏延时，单位毫秒，为 0 则不会自动隐藏',
            'en-US': 'timeout in milliseconds to hide tooltip',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'tabindex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tabindex',
            'en-US': 'Tabindex of Tooltip',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Tooltip 组件的 tabindex',
            'en-US': 'tabindex of Tooltip',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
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
        'zh-CN': '文字提示',
        'en-US': 'Tooltip',
      },
      screenshot: './screenshots/tooltip.webp',
      schema: {
        componentName: 'ElTooltip',
        props: {
          title: '标题',
          content: '内容',
        },
        children: [
          {
            componentName: 'ElButton',
            props: {},
            children: '文字提示',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
