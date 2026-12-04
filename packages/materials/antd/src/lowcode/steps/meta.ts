import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (steps); see https://ant.design/components/steps-cn
const meta = {
  componentName: 'Steps',
  title: '步骤条',
  group: 'Ant Design 组件',
  category: '导航',
  docUrl: 'https://ant.design/components/steps-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'current',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定当前步骤',
            'en-US': 'current',
          },
          tip: '指定当前步骤，从 0 开始记数。在子 Step 元素中，可以通过 status 属性覆盖状态',
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'iconRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义渲染图标',
            'en-US': 'iconRender',
          },
          tip: '自定义渲染图标，请优先使用 items.icon',
        },
        setter: [
          {
            componentName: 'JsonSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
        supportVariable: true,
      },
      {
        name: 'initial',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '起始序号',
            'en-US': 'initial',
          },
          tip: '起始序号，从 0 开始记数',
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'maxCount',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '最大可见步骤项数量',
            'en-US': 'maxCount',
          },
          tip: '最大可见步骤项数量（>= 3）。超出数量的步骤区间会聚合成禁用的省略号步骤。',
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'orientation',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定步骤条方向',
            'en-US': 'orientation',
          },
          tip: '指定步骤条方向。目前支持水平（horizontal）和竖直（vertical）两种方向',
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'horizontal',
      },
      {
        name: 'percent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'percent',
            'en-US': 'percent',
          },
          tip: '当前 process 步骤显示的进度条进度（只对基本类型的 Steps 生效）',
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'responsive',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'responsive',
            'en-US': 'responsive',
          },
          tip: '当屏幕宽度小于 532px 时自动变为垂直模式',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定大小',
            'en-US': 'size',
          },
          tip: '指定大小，目前支持普通（medium）和迷你（small）',
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'medium',
      },
      {
        name: 'status',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定当前步骤的状态',
            'en-US': 'status',
          },
          tip: '指定当前步骤的状态，可选 wait process finish error',
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'process',
      },
      {
        name: 'titlePlacement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定标签放置位置',
            'en-US': 'titlePlacement',
          },
          tip: '指定标签放置位置，默认水平放图标右侧，可选 vertical 放图标下方',
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'horizontal',
      },
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '步骤条类型',
            'en-US': 'type',
          },
          tip: '步骤条类型，可选 default dot inline navigation panel',
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'default',
      },
      {
        name: 'variant',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '样式变体',
            'en-US': 'variant',
          },
          tip: '设置样式变体',
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'filled',
                value: 'filled',
              },
              {
                title: 'outlined',
                value: 'outlined',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'filled',
      },
      {
        name: 'items',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '配置选项卡内容',
            'en-US': 'items',
          },
          tip: '配置选项卡内容',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onChange',
          description: '点击切换步骤时触发',
          template:
            "onChange(...args) {\n  // 点击切换步骤时触发\n  console.log('onChange', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '步骤条',
      screenshot: './screenshots/steps.webp',
      schema: {
        componentName: 'Steps',
        props: {
          current: 1,
          items: [
            {
              title: '步骤一',
            },
            {
              title: '步骤二',
            },
            {
              title: '步骤三',
            },
          ],
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
