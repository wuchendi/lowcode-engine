import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (border-beam); see https://ant.design/components/border-beam-cn
const meta = {
  componentName: 'BorderBeam',
  title: '边框流光',
  group: 'Ant Design 组件',
  category: '其他',
  docUrl: 'https://ant.design/components/border-beam-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'color',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '流光颜色配置',
            'en-US': 'color',
          },
          tip: '流光颜色配置，支持单色字符串或渐变停靠点数组。percent 使用 0 ~ 100 的输入区间，组件会在内部为尾部透明过渡预留空间',
        },
        setter: [
          {
            componentName: 'ColorSetter',
          },
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'count',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '均匀分布的流光数量',
            'en-US': 'count',
          },
          tip: '均匀分布的流光数量，应为正整数',
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 1,
      },
      {
        name: 'duration',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '流光完成一圈动画的时间',
            'en-US': 'duration',
          },
          tip: '流光完成一圈动画的时间，单位秒',
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 6,
      },
      {
        name: 'items',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '每条流光的配置',
            'en-US': 'items',
          },
          tip: '每条流光的配置。数组长度决定流光数量，并且优先于 count。数组项未设置的属性会继承顶层的 color、lineWidth、outset 和 size',
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'lineWidth',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '流光线宽',
            'en-US': 'lineWidth',
          },
          tip: '流光线宽，数字类型按像素处理',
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
        defaultValue: '1px',
      },
      {
        name: 'outset',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '流光层相对容器边缘的外扩距离',
            'en-US': 'outset',
          },
          tip: '流光层相对容器边缘的外扩距离，遇到裁剪容器时可设为 0',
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
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '流光可见段的尺寸',
            'en-US': 'size',
          },
          tip: '流光可见段的尺寸，数字类型按像素处理',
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
        defaultValue: 100,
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
      title: '边框流光',
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'BorderBeam',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
