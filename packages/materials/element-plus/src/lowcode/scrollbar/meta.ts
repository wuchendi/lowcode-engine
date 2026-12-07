import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (scrollbar); see https://element-plus.org/zh-CN/component/scrollbar.html
const meta = {
  componentName: 'ElScrollbar',
  title: {
    type: 'i18n',
    'zh-CN': '滚动条',
    'en-US': 'Scrollbar',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于替换浏览器原生滚动条。',
    'en-US': "Used to replace the browser's native scrollbar.",
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '基础组件',
    'en-US': 'Basic',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/scrollbar.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'height',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '滚动条高度',
            'en-US': 'Height of scrollbar',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '滚动条高度',
            'en-US': 'height of scrollbar',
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
        name: 'maxHeight',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '滚动条最大高度',
            'en-US': 'Max height of scrollbar',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '滚动条最大高度',
            'en-US': 'max height of scrollbar',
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
        name: 'native',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否使用原生滚动条样式',
            'en-US': 'native',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否使用原生滚动条样式',
            'en-US': 'whether to use the native scrollbar style',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'wrapStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '包裹容器的自定义样式',
            'en-US': 'Style of wrap container',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '包裹容器的自定义样式',
            'en-US': 'style of wrap container',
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
        name: 'wrapClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '包裹容器的自定义类名',
            'en-US': 'Class of wrap container',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '包裹容器的自定义类名',
            'en-US': 'class of wrap container',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'viewStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '视图的自定义样式',
            'en-US': 'Style of view',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '视图的自定义样式',
            'en-US': 'style of view',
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
        name: 'viewClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '视图的自定义类名',
            'en-US': 'Class of view',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '视图的自定义类名',
            'en-US': 'class of view',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'noresize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '不响应容器尺寸变化',
            'en-US': 'noresize',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '不响应容器尺寸变化，如果容器尺寸不会发生变化，最好设置它可以优化性能',
            'en-US':
              'do not respond to container size changes, if the container size does not change, it is better to set it to optimize performance',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'tag',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '视图的元素标签',
            'en-US': 'tag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '视图的元素标签',
            'en-US': 'element tag of the view',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'div',
      },
      {
        name: 'always',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '滚动条总是显示',
            'en-US': 'Always show scrollbar',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '滚动条总是显示',
            'en-US': 'always show scrollbar',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'mask',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'mask',
            'en-US': 'Gradient masks',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'Gradient masks: true for all edges, a direction for one edge, and false to disable',
            'en-US':
              'Gradient masks: true for all edges, a direction for one edge, and false to disable',
          },
        },
        setter: [
          {
            componentName: 'RadioGroupSetter',
            props: {
              options: [
                {
                  title: 'top',
                  value: 'top',
                },
                {
                  title: 'bottom',
                  value: 'bottom',
                },
                {
                  title: 'left',
                  value: 'left',
                },
                {
                  title: 'right',
                  value: 'right',
                },
              ],
            },
          },
          {
            componentName: 'BoolSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'minSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '滚动条最小尺寸',
            'en-US': 'Minimum size of scrollbar',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '滚动条最小尺寸',
            'en-US': 'minimum size of scrollbar',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 20,
      },
      {
        name: 'id',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '视图ID',
            'en-US': 'Id of view',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '视图ID',
            'en-US': 'id of view',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'role',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '视图的角色',
            'en-US': 'Role of view',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '视图的角色',
            'en-US': 'role of view',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'ariaLabel',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '视图的 aria-label',
            'en-US': 'Aria-label of view',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '视图的 aria-label',
            'en-US': 'aria-label of view',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'ariaOrientation',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'ariaOrientation',
            'en-US': 'Aria-orientation of view',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '视图的 aria-orientation',
            'en-US': 'aria-orientation of view',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'horizontal',
                value: 'horizontal',
              },
              {
                title: 'vertical',
                value: 'vertical',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'tabindex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '容器的tabindex',
            'en-US': 'Tabindex of wrap container',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '容器的tabindex',
            'en-US': 'tabindex of wrap container',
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
        name: 'distance',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '触发到达底部事件的距离',
            'en-US': 'distance',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '触发到达底部事件的距离（像素）',
            'en-US': 'trigger end-reached event distance(px)',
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
      events: [
        {
          name: 'onScroll',
          description: {
            type: 'i18n',
            'zh-CN': '当触发滚动事件时，返回滚动的距离',
            'en-US': 'triggers when scrolling, return distance of scrolling',
          },
          template:
            "onScroll(...args, extParams) {\n  // triggers when scrolling, return distance of scrolling\n  console.log('onScroll', ...args)\n}",
        },
        {
          name: 'onEndReached',
          description: {
            type: 'i18n',
            'zh-CN': '触发滚动结束时的触发器',
            'en-US': 'triggers when the end of a scroll is triggered',
          },
          template:
            "onEndReached(...args, extParams) {\n  // triggers when the end of a scroll is triggered\n  console.log('onEndReached', ...args)\n}",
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
        'zh-CN': '滚动条',
        'en-US': 'Scrollbar',
      },
      screenshot: './screenshots/scrollbar.webp',
      schema: {
        componentName: 'ElScrollbar',
        props: {},
        children: '滚动条',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
