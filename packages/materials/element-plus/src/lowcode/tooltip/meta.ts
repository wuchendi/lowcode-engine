import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (tooltip); see https://element-plus.org/zh-CN/component/tooltip.html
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
    'zh-CN': '反馈组件',
    'en-US': 'Feedback',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/tooltip.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'appendTo',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'appendTo',
            'en-US': 'appendTo',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指示 Tooltip 的内容将附加在哪一个网页元素上',
            'en-US': 'Which element the tooltip CONTENT appends to',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'effect',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Tooltip 主题',
            'en-US': 'Tooltip theme',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Tooltip 主题，内置了 dark / light 两种',
            'en-US': 'Tooltip theme, built-in theme: dark / light',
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
            'zh-CN': '显示的内容，也可被 slot#content 覆盖',
            'en-US': 'Display content, can be overridden by slot#content',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'rawContent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'rawContent',
            'en-US': 'rawContent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'content 中的内容是否作为 HTML 字符串处理',
            'en-US': 'Whether content is treated as HTML string',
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
            'zh-CN': 'placement',
            'en-US': 'Position of Tooltip',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Tooltip 组件出现的位置',
            'en-US': 'Position of Tooltip',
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
        name: 'fallbackPlacements',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'fallbackPlacements',
            'en-US': 'fallbackPlacements',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Tooltip 可用的 positions 请查看popper.js 文档',
            'en-US': 'List of possible positions for Tooltip popper.js',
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
        name: 'v-model:visible',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Tooltip 组件可见性',
            'en-US': 'Visibility of Tooltip',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Tooltip 组件可见性',
            'en-US': 'Visibility of Tooltip',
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
            'zh-CN': 'Tooltip 组件是否禁用',
            'en-US': 'Whether Tooltip is disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Tooltip 组件是否禁用',
            'en-US': 'Whether Tooltip is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'offset',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'offset',
            'en-US': 'Offset of the Tooltip',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Tooltip 出现位置的偏移量',
            'en-US': 'Offset of the Tooltip',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 12,
      },
      {
        name: 'transition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '动画名称',
            'en-US': 'Animation name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '动画名称',
            'en-US': 'Animation name',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'popperOptions',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popper.js 参数',
            'en-US': 'Popper',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'popper.js 参数',
            'en-US': 'popper.js parameters',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'arrowOffset',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'arrowOffset',
            'en-US': 'Controls the offset',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '控制Tooltip的箭头相对于弹出窗口的偏移(添加)。',
            'en-US':
              'Controls the offset (padding) of the tooltip’s arrow relative to the popper.',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 5,
      },
      {
        name: 'showAfter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '延迟显示时间',
            'en-US': 'Delay of appearance',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '延迟显示时间（以毫秒为单位），在受控模式下无效。',
            'en-US':
              'Delay of appearance, in millisecond, not valid in controlled mode',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'showArrow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'showArrow',
            'en-US': 'showArrow',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'tooltip 的内容是否有箭头',
            'en-US': 'Whether the tooltip content has an arrow',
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
            'zh-CN': '消失延迟时间',
            'en-US': 'Delay of disappear',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '消失延迟时间（以毫秒为单位），在受控模式下无效。',
            'en-US':
              'Delay of disappear, in millisecond, not valid in controlled mode',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 200,
      },
      {
        name: 'autoClose',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '隐藏提示框的超时时间',
            'en-US': 'autoClose',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '隐藏提示框的超时时间（以毫秒为单位），在受控模式下无效。',
            'en-US':
              'Timeout in milliseconds to hide tooltip, not valid in controlled mode',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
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
            'zh-CN': '为 Tooltip 的 popper 添加自定义类名',
            'en-US': "Custom class name for Tooltip's popper",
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
            'zh-CN': '为 Tooltip 的 popper 添加自定义样式',
            'en-US': "Custom style for Tooltip's popper",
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
            'en-US': 'Whether the mouse can enter the tooltip',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'teleported',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否使用 teleport',
            'en-US': 'teleported',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否使用 teleport。设置成 true则会被追加到 append-to 的位置',
            'en-US':
              'Whether tooltip content is teleported, if true it will be teleported to where append-to sets',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'trigger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '提示框的触发方式',
            'en-US': 'trigger',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '提示框的触发方式（用于显示），在受控模式下无效。',
            'en-US':
              'How should the tooltip be triggered (to show), not valid in controlled mode',
          },
        },
        setter: [
          {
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
                {
                  title: 'focus',
                  value: 'focus',
                },
                {
                  title: 'contextmenu',
                  value: 'contextmenu',
                },
              ],
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 'hover',
      },
      {
        name: 'virtualTriggering',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '用来标识虚拟触发是否被启用',
            'en-US': 'virtualTriggering',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '用来标识虚拟触发是否被启用',
            'en-US': 'Indicates whether virtual triggering is enabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'virtualRef',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标识虚拟触发时的触发元素',
            'en-US': 'virtualRef',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标识虚拟触发时的触发元素',
            'en-US':
              'Indicates the reference element to which the tooltip is attached',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'triggerKeys',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'triggerKeys',
            'en-US': 'triggerKeys',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '当通过鼠标点击使触发元素获得焦点时，可以定义一组键盘按键代码，通过键盘控制提示框的显示，在受控模式下无效。',
            'en-US':
              'When you click the mouse to focus on the trigger element, you can define a set of keyboard codes to control the display of tooltip through the keyboard, not valid in controlled mode',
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
        name: 'persistent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'persistent',
            'en-US': 'persistent',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '当tooltip未激活且 persistent 为 false 时，tooltip将被销毁。',
            'en-US':
              'When tooltip inactive and persistent is false , tooltip will be destroyed',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'ariaLabel',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'ariaLabel',
            'en-US': 'Same as aria-label',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '和 aria-label 属性保持一致',
            'en-US': 'Same as aria-label',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'focusOnTarget',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当通过悬停触发提示时',
            'en-US': 'focusOnTarget',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当通过悬停触发提示时，是否聚焦触发元素，以提升可访问性',
            'en-US':
              'When triggering tooltips through hover, whether to focus the trigger element, which improves accessibility',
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
      events: [
        {
          name: 'onBeforeShow',
          description: {
            type: 'i18n',
            'zh-CN': '在显示提示框之前触发。 将触发原因作为参数传入。',
            'en-US':
              'Triggers before tooltip is shown. Passes trigger reason as argument.',
          },
          template:
            "onBeforeShow(...args, extParams) {\n  // Triggers before tooltip is shown. Passes trigger reason as argument.\n  console.log('onBeforeShow', ...args)\n}",
        },
        {
          name: 'onShow',
          description: {
            type: 'i18n',
            'zh-CN': '在提示框显示时触发。 将触发原因作为参数传入。',
            'en-US':
              'Triggers when tooltip is shown. Passes trigger reason as argument.',
          },
          template:
            "onShow(...args, extParams) {\n  // Triggers when tooltip is shown. Passes trigger reason as argument.\n  console.log('onShow', ...args)\n}",
        },
        {
          name: 'onBeforeHide',
          description: {
            type: 'i18n',
            'zh-CN': '在提示框隐藏之前触发。 将触发原因作为参数传入。',
            'en-US':
              'Triggers before tooltip is hidden. Passes trigger reason as argument.',
          },
          template:
            "onBeforeHide(...args, extParams) {\n  // Triggers before tooltip is hidden. Passes trigger reason as argument.\n  console.log('onBeforeHide', ...args)\n}",
        },
        {
          name: 'onHide',
          description: {
            type: 'i18n',
            'zh-CN': '在提示框隐藏时触发。 将触发原因作为参数传入。',
            'en-US':
              'Triggers when tooltip is hidden. Passes trigger reason as argument.',
          },
          template:
            "onHide(...args, extParams) {\n  // Triggers when tooltip is hidden. Passes trigger reason as argument.\n  console.log('onHide', ...args)\n}",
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
