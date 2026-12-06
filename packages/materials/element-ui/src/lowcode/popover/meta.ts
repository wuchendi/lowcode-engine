import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (popover); see https://element.eleme.cn/#/zh-CN/component/popover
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
    'zh-CN': '其他',
    'en-US': 'Others',
  },
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/popover',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'trigger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '触发方式',
            'en-US': 'trigger',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '触发方式',
            'en-US': 'how the popover is triggered',
          },
        },
        setter: {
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
                title: 'manual',
                value: 'manual',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'click',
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
        name: 'content',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '显示的内容',
            'en-US': 'Popover content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '显示的内容，也可以通过 slot 传入 DOM',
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
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '状态是否可见',
            'en-US': 'Whether popover is visible',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '状态是否可见',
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
            'zh-CN': '出现位置的偏移量',
            'en-US': 'Popover offset',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '出现位置的偏移量',
            'en-US': 'popover offset',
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
            'en-US': 'Popover transition animation',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '定义渐变动画',
            'en-US': 'popover transition animation',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'fade-in-linear',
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
              'whether a tooltip arrow is displayed or not. For more info, please refer to Vue-popper',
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
        name: 'openDelay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'openDelay',
            'en-US': 'openDelay',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '触发方式为 hover 时的显示延迟，单位为毫秒',
            'en-US':
              'delay before appearing when trigger is hover, in milliseconds',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'closeDelay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'closeDelay',
            'en-US': 'closeDelay',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '触发方式为 hover 时的隐藏延迟，单位为毫秒',
            'en-US':
              'delay before disappearing when trigger is hover, in milliseconds',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 200,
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
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'reference',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'reference',
            'en-US': 'reference',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '触发 Popover 显示的 HTML 元素',
            'en-US': 'HTML element that triggers popover',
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
            "onShow(extParams) {\n  // triggers when popover shows\n  console.log('onShow', extParams)\n}",
        },
        {
          name: 'onAfter-enter',
          description: {
            type: 'i18n',
            'zh-CN': '显示动画播放完毕后触发',
            'en-US': 'triggers when the entering transition ends',
          },
          template:
            "onAfterEnter(extParams) {\n  // triggers when the entering transition ends\n  console.log('onAfterEnter', extParams)\n}",
        },
        {
          name: 'onHide',
          description: {
            type: 'i18n',
            'zh-CN': '隐藏时触发',
            'en-US': 'triggers when popover hides',
          },
          template:
            "onHide(extParams) {\n  // triggers when popover hides\n  console.log('onHide', extParams)\n}",
        },
        {
          name: 'onAfter-leave',
          description: {
            type: 'i18n',
            'zh-CN': '隐藏动画播放完毕后触发',
            'en-US': 'triggers when the leaving transition ends',
          },
          template:
            "onAfterLeave(extParams) {\n  // triggers when the leaving transition ends\n  console.log('onAfterLeave', extParams)\n}",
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
