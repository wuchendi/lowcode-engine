import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (steps); see https://ant.design/components/steps-cn
const meta = {
  componentName: 'Steps',
  title: {
    type: 'i18n',
    'zh-CN': '步骤条',
    'en-US': 'Steps',
  },
  description: {
    type: 'i18n',
    'zh-CN': '引导用户按照流程完成任务的导航条。',
    'en-US': 'A navigation bar that guides users through the steps of a task.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '导航',
    'en-US': 'Navigation',
  },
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
          tip: {
            type: 'i18n',
            'zh-CN':
              '指定当前步骤，从 0 开始记数。在子 Step 元素中，可以通过 status 属性覆盖状态',
            'en-US':
              'To set the current step, counting from 0. You can overwrite this state by using status of Step',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'iconRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义渲染图标',
            'en-US': 'Custom render icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义渲染图标，请优先使用 items.icon',
            'en-US': 'Custom render icon, please use items.icon first',
          },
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
            'en-US': 'The initial step',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '起始序号，从 0 开始记数',
            'en-US': 'Set the initial step, counting from 0',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN':
              '最大可见步骤项数量（>= 3）。超出数量的步骤区间会聚合成禁用的省略号步骤。',
            'en-US':
              'Maximum number of step items to display (>= 3). Hidden ranges are collapsed into disabled ellipsis steps.',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN':
              '指定步骤条方向。目前支持水平（horizontal）和竖直（vertical）两种方向',
            'en-US':
              'To specify the orientation of the step bar, horizontal or vertical',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN':
              '当前 process 步骤显示的进度条进度（只对基本类型的 Steps 生效）',
            'en-US':
              'Progress circle percentage of current step in process status (only works on basic Steps)',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '当屏幕宽度小于 532px 时自动变为垂直模式',
            'en-US':
              'Change to vertical direction when screen width smaller than 532px',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '指定大小，目前支持普通（medium）和迷你（small）',
            'en-US':
              'To specify the size of the step bar, medium and small are currently supported',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '指定当前步骤的状态，可选 wait process finish error',
            'en-US':
              'To specify the status of current step, can be set to one of the following values: wait process finish error',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN':
              '指定标签放置位置，默认水平放图标右侧，可选 vertical 放图标下方',
            'en-US':
              'Place title and content with horizontal or vertical direction',
          },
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
            'en-US': 'Type of steps',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '步骤条类型，可选 default dot inline navigation panel',
            'en-US':
              'Type of steps, can be set to one of the following values: default dot inline navigation panel',
          },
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
            'en-US': 'Config style variant',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置样式变体',
            'en-US': 'Config style variant',
          },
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
            'en-US': 'StepItem content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '配置选项卡内容',
            'en-US': 'StepItem content',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: {
                componentName: 'ObjectSetter',
                initialValue: {
                  title: '步骤',
                },
                props: {
                  config: {
                    items: [
                      {
                        name: 'title',
                        title: {
                          type: 'i18n',
                          'zh-CN': '标题',
                          'en-US': 'Title',
                        },
                        setter: [
                          {
                            componentName: 'StringSetter',
                          },
                          {
                            componentName: 'SlotSetter',
                            initialValue: {
                              type: 'JSSlot',
                              value: [],
                            },
                          },
                        ],
                        isRequired: true,
                      },
                      {
                        name: 'content',
                        title: {
                          type: 'i18n',
                          'zh-CN': '描述',
                          'en-US': 'Content',
                        },
                        setter: [
                          {
                            componentName: 'StringSetter',
                          },
                          {
                            componentName: 'SlotSetter',
                            initialValue: {
                              type: 'JSSlot',
                              value: [],
                            },
                          },
                        ],
                        isRequired: true,
                      },
                      {
                        name: 'subTitle',
                        title: {
                          type: 'i18n',
                          'zh-CN': '子标题',
                          'en-US': 'Subtitle',
                        },
                        setter: [
                          {
                            componentName: 'StringSetter',
                          },
                          {
                            componentName: 'SlotSetter',
                            initialValue: {
                              type: 'JSSlot',
                              value: [],
                            },
                          },
                        ],
                      },
                      {
                        name: 'icon',
                        title: {
                          type: 'i18n',
                          'zh-CN': '图标',
                          'en-US': 'Icon',
                        },
                        setter: [
                          {
                            componentName: 'CIconSetter',
                            props: {
                              library: 'antd',
                              component: 'Icon',
                              nameProp: 'type',
                            },
                          },
                          {
                            componentName: 'SlotSetter',
                            initialValue: {
                              type: 'JSSlot',
                              value: [],
                            },
                          },
                        ],
                      },
                      {
                        name: 'status',
                        title: {
                          type: 'i18n',
                          'zh-CN': '状态',
                          'en-US': 'Status',
                        },
                        setter: {
                          componentName: 'RadioGroupSetter',
                          props: {
                            options: [
                              {
                                title: 'wait',
                                value: 'wait',
                              },
                              {
                                title: 'process',
                                value: 'process',
                              },
                              {
                                title: 'finish',
                                value: 'finish',
                              },
                              {
                                title: 'error',
                                value: 'error',
                              },
                            ],
                          },
                        },
                      },
                      {
                        name: 'disabled',
                        title: {
                          type: 'i18n',
                          'zh-CN': '是否禁用',
                          'en-US': 'Disabled',
                        },
                        setter: 'BoolSetter',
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
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '点击切换步骤时触发',
            'en-US': 'Trigger when Step is changed',
          },
          template:
            "onChange(...args) {\n  // Trigger when Step is changed\n  console.log('onChange', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '步骤条',
        'en-US': 'Steps',
      },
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
