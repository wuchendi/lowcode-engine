import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (timeline); see https://element.eleme.cn/#/zh-CN/component/timeline
const meta = {
  componentName: 'ElTimelineItem',
  title: {
    type: 'i18n',
    'zh-CN': '时间线 TimelineItem',
    'en-US': 'Timeline TimelineItem',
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/timeline',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'timestamp',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '时间戳',
            'en-US': 'Timestamp content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '时间戳',
            'en-US': 'timestamp content',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'hideTimestamp',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否隐藏时间戳',
            'en-US': 'Whether to show timestamp',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否隐藏时间戳',
            'en-US': 'whether to show timestamp',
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
            'zh-CN': '时间戳位置',
            'en-US': 'Position of timestamp',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '时间戳位置',
            'en-US': 'position of timestamp',
          },
        },
        setter: {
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
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'bottom',
      },
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '节点类型',
            'en-US': 'Node type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '节点类型',
            'en-US': 'node type',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'primary',
                value: 'primary',
              },
              {
                title: 'success',
                value: 'success',
              },
              {
                title: 'warning',
                value: 'warning',
              },
              {
                title: 'danger',
                value: 'danger',
              },
              {
                title: 'info',
                value: 'info',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'color',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '节点颜色',
            'en-US': 'Background color of node',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '节点颜色',
            'en-US': 'background color of node',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'hsl',
                value: 'hsl',
              },
              {
                title: 'hsv',
                value: 'hsv',
              },
              {
                title: 'hex',
                value: 'hex',
              },
              {
                title: 'rgb',
                value: 'rgb',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '节点尺寸',
            'en-US': 'Node size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '节点尺寸',
            'en-US': 'node size',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'normal',
                value: 'normal',
              },
              {
                title: 'large',
                value: 'large',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'normal',
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '节点图标',
            'en-US': 'Icon class name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '节点图标',
            'en-US': 'icon class name',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'dot',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义节点',
            'en-US': 'Custom defined node',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义节点',
            'en-US': 'Custom defined node',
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
        parentWhitelist: ['ElTimeline'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '时间线 TimelineItem',
        'en-US': 'Timeline TimelineItem',
      },
      screenshot: './screenshots/timeline-item.webp',
      schema: {
        componentName: 'ElTimelineItem',
        props: {},
        children: '时间线',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
