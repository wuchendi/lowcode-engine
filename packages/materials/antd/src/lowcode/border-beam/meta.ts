import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (border-beam); see https://ant.design/components/border-beam-cn
const meta = {
  componentName: 'BorderBeam',
  title: {
    type: 'i18n',
    'zh-CN': '边框流光',
    'en-US': 'BorderBeam',
  },
  description: {
    type: 'i18n',
    'zh-CN': '为容器边框提供持续流动的装饰性高亮效果。',
    'en-US':
      'Decorative component that renders a moving beam along a container border.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '其他',
    'en-US': 'Other',
  },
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
            'en-US': 'Beam color configuration',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '流光颜色配置，支持单色字符串或渐变停靠点数组。percent 使用 0 ~ 100 的输入区间，组件会在内部为尾部透明过渡预留空间',
            'en-US':
              'Beam color configuration. Supports a single color string or gradient stops. percent uses the 0 ~ 100 input range and BorderBeam reserves tail space for the transparent fade',
          },
        },
        setter: [
          {
            componentName: 'ColorSetter',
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
          tip: {
            type: 'i18n',
            'zh-CN': '均匀分布的流光数量，应为正整数',
            'en-US':
              'Number of evenly distributed beams. It should be a positive integer',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '流光完成一圈动画的时间，单位秒',
            'en-US': 'Time in seconds for the beam to complete one loop',
          },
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
            'en-US': 'Per-beam configurations',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '每条流光的配置。数组长度决定流光数量，并且优先于 count。数组项未设置的属性会继承顶层的 color、lineWidth、outset 和 size',
            'en-US':
              'Per-beam configurations. The array length determines the number of beams and takes precedence over count. Omitted item properties inherit the top-level color, lineWidth, outset, and size',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: {
                componentName: 'ObjectSetter',
                initialValue: {
                  color: '#1677ff',
                  size: 100,
                },
                props: {
                  config: {
                    items: [
                      {
                        name: 'color',
                        title: {
                          type: 'i18n',
                          'zh-CN': '颜色',
                          'en-US': 'Color',
                        },
                        setter: 'ColorSetter',
                        isRequired: true,
                      },
                      {
                        name: 'size',
                        title: {
                          type: 'i18n',
                          'zh-CN': '尺寸',
                          'en-US': 'Size',
                        },
                        setter: [
                          {
                            componentName: 'NumberSetter',
                          },
                          {
                            componentName: 'StringSetter',
                          },
                        ],
                        isRequired: true,
                      },
                      {
                        name: 'lineWidth',
                        title: {
                          type: 'i18n',
                          'zh-CN': '线宽',
                          'en-US': 'Line width',
                        },
                        setter: [
                          {
                            componentName: 'NumberSetter',
                          },
                          {
                            componentName: 'StringSetter',
                          },
                        ],
                      },
                      {
                        name: 'outset',
                        title: {
                          type: 'i18n',
                          'zh-CN': '外扩距离',
                          'en-US': 'Outset',
                        },
                        setter: [
                          {
                            componentName: 'NumberSetter',
                          },
                          {
                            componentName: 'StringSetter',
                          },
                        ],
                      },
                    ],
                  },
                },
              },
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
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
          tip: {
            type: 'i18n',
            'zh-CN': '流光线宽，数字类型按像素处理',
            'en-US': 'Width of the beam line. Numbers are treated as pixels',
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
          tip: {
            type: 'i18n',
            'zh-CN': '流光层相对容器边缘的外扩距离，遇到裁剪容器时可设为 0',
            'en-US':
              'Outset distance of the beam layer from the container edge. Set to 0 for clipped containers',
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
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '流光可见段的尺寸',
            'en-US': 'size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '流光可见段的尺寸，数字类型按像素处理',
            'en-US':
              'Size of the visible beam segment. Numbers are treated as pixels',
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
      title: {
        type: 'i18n',
        'zh-CN': '边框流光',
        'en-US': 'BorderBeam',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'BorderBeam',
        children: [
          {
            componentName: 'Card',
            props: {
              title: '卡片',
            },
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
