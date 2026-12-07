import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (timeline); see https://element-plus.org/zh-CN/component/timeline.html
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
    'zh-CN': '数据展示',
    'en-US': 'Data',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/timeline.html',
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
        name: 'center',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否垂直居中',
            'en-US': 'Whether vertically centered',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否垂直居中',
            'en-US': 'whether vertically centered',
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
        setter: 'ColorSetter',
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
            'zh-CN': '自定义图标',
            'en-US': 'Icon component',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义图标',
            'en-US': 'icon component',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'hollow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否空心点',
            'en-US': 'Icon is hollow',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否空心点',
            'en-US': 'icon is hollow',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'dot',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'dot',
            'en-US': 'dot',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '为时间线项目自定义已定义的节点',
            'en-US': 'customize defined node for timeline item',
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
