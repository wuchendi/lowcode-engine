import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (popover); see https://element-plus.org/zh-CN/component/popover.html
const meta = {
  componentName: 'ElPopover',
  title: {
    type: 'i18n',
    'zh-CN': '弹出框',
    'en-US': 'Popover',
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
  docUrl: 'https://element-plus.org/zh-CN/component/popover.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'trigger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popover 触发方式',
            'en-US': 'trigger',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'popover 触发方式，在受控模式下无效。',
            'en-US':
              'how the popover is triggered, not valid in controlled mode',
          },
        },
        setter: [
          {
            componentName: 'RadioGroupSetter',
            props: {
              options: [
                {
                  title: 'click',
                  value: 'click',
                },
                {
                  title: 'focus',
                  value: 'focus',
                },
                {
                  title: 'hover',
                  value: 'hover',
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
              '当通过鼠标点击使触发元素获得焦点时，可以定义一组键盘按键代码，通过键盘控制气泡框的显示，在受控模式下无效。',
            'en-US':
              'When you click the mouse to focus on the trigger element, you can define a set of keyboard codes to control the display of popover through the keyboard, not valid in controlled mode',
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
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标题',
            'en-US': 'Popover title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题',
            'en-US': 'popover title',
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
            'zh-CN': 'Tooltip 主题，Element Plus 内置了 dark / light 两种主题',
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
        defaultValue: 'light',
      },
      {
        name: 'content',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '显示的内容',
            'en-US': 'Popover content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '显示的内容，也可以通过写入默认 slot 修改显示内容',
            'en-US': 'popover content, can be replaced with a default slot',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'width',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '宽度',
            'en-US': 'Popover width',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '宽度',
            'en-US': 'popover width',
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
        defaultValue: '150',
      },
      {
        name: 'placement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '出现位置',
            'en-US': 'Popover placement',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '出现位置',
            'en-US': 'popover placement',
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
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Popover 是否可用',
            'en-US': 'Whether Popover is disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Popover 是否可用',
            'en-US': 'whether Popover is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'v-model:visible',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Popover 是否显示',
            'en-US': 'Whether popover is visible',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Popover 是否显示',
            'en-US': 'whether popover is visible',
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
            'zh-CN': '浮层偏移量',
            'en-US': 'Popover offset',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '浮层偏移量, Popover 是在 Tooltip,基础上开发的， Popover的 offset 是 undefined, 但Tooltip 的 offset 是12',
            'en-US':
              'popover offset, Popover is built with Tooltip, offset of Popover is undefined, but offset of Tooltip is 12',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'transition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '定义渐变动画',
            'en-US': 'Popover transition animation',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '定义渐变动画，默认是 el-fade-in-linear',
            'en-US':
              'popover transition animation, the default is el-fade-in-linear',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
            'zh-CN': '是否显示 Tooltip 箭头，欲了解更多信息，请参考 ElPopper',
            'en-US':
              'whether a tooltip arrow is displayed or not. For more info, please refer to ElPopper',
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
            'en-US': 'Parameters for popper',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'popper.js 的参数',
            'en-US': 'parameters for popper.js',
          },
        },
        setter: 'JsonSetter',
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
            'en-US': 'custom class name for popover',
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
            'zh-CN': '为 popper 自定义样式',
            'en-US': 'Custom style for popover',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '为 popper 自定义样式',
            'en-US': 'custom style for popover',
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
              'delay of appearance, in millisecond, not valid in controlled mode',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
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
              'delay of disappear, in millisecond, not valid in controlled mode',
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
              'timeout in milliseconds to hide tooltip, not valid in controlled mode',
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
            'en-US': 'Tabindex of Popover',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Popover 组件的 tabindex',
            'en-US': 'tabindex of Popover',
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
        defaultValue: '0',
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
            'zh-CN': '是否将 popover 的下拉列表插入至 body 元素',
            'en-US': 'whether popover dropdown is teleported to the body',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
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
            'en-US': 'which element the popover CONTENT appends to',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'body',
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
              '当 popover 组件长时间不触发且 persistent 属性设置为 false 时, popover 将会被删除',
            'en-US':
              'when popover inactive and persistent is false , popover will be destroyed',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'virtualTriggering',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否启用虚拟触发器',
            'en-US': 'virtualTriggering',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否启用虚拟触发器',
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
            'zh-CN': 'virtualRef',
            'en-US': 'virtualRef',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '代表 tooltip 所要附加的参照元素',
            'en-US':
              'Indicates the reference element to which the popover is attached',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'reference',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '触发弹出框的 HTML 元素',
            'en-US': 'reference',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '触发弹出框的 HTML 元素，只接受单个根元素。',
            'en-US':
              'HTML element that triggers popover, only a single root element is accepted',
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
          name: 'onShow',
          description: {
            type: 'i18n',
            'zh-CN': '显示时触发',
            'en-US': 'triggers when popover shows',
          },
          template:
            "onShow(...args, extParams) {\n  // triggers when popover shows\n  console.log('onShow', ...args)\n}",
        },
        {
          name: 'onBeforeEnter',
          description: {
            type: 'i18n',
            'zh-CN': '显示动画播放前触发',
            'en-US': 'triggers when the entering transition before',
          },
          template:
            "onBeforeEnter(...args, extParams) {\n  // triggers when the entering transition before\n  console.log('onBeforeEnter', ...args)\n}",
        },
        {
          name: 'onAfterEnter',
          description: {
            type: 'i18n',
            'zh-CN': '显示动画播放完毕后触发',
            'en-US': 'triggers when the entering transition ends',
          },
          template:
            "onAfterEnter(...args, extParams) {\n  // triggers when the entering transition ends\n  console.log('onAfterEnter', ...args)\n}",
        },
        {
          name: 'onHide',
          description: {
            type: 'i18n',
            'zh-CN': '隐藏时触发',
            'en-US': 'triggers when popover hides',
          },
          template:
            "onHide(...args, extParams) {\n  // triggers when popover hides\n  console.log('onHide', ...args)\n}",
        },
        {
          name: 'onBeforeLeave',
          description: {
            type: 'i18n',
            'zh-CN': '隐藏动画播放前触发',
            'en-US': 'triggers when the leaving transition before',
          },
          template:
            "onBeforeLeave(...args, extParams) {\n  // triggers when the leaving transition before\n  console.log('onBeforeLeave', ...args)\n}",
        },
        {
          name: 'onAfterLeave',
          description: {
            type: 'i18n',
            'zh-CN': '隐藏动画播放完毕后触发',
            'en-US': 'triggers when the leaving transition ends',
          },
          template:
            "onAfterLeave(...args, extParams) {\n  // triggers when the leaving transition ends\n  console.log('onAfterLeave', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
      noPlaceholder: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '弹出框',
        'en-US': 'Popover',
      },
      screenshot: './screenshots/popover.webp',
      schema: {
        componentName: 'ElPopover',
        props: {
          title: '标题',
          content: '内容',
          reference: {
            type: 'JSSlot',
            value: [
              {
                componentName: 'ElButton',
                props: {},
                children: '弹出框',
              },
            ],
          },
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
