import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (steps); see https://antdv.com/components/steps-cn
const meta = {
  componentName: 'ASteps',
  title: {
    type: 'i18n',
    'zh-CN': '步骤条',
    'en-US': 'Steps',
  },
  description: {
    type: 'i18n',
    'zh-CN': '引导用户按照流程完成任务的导航条。',
    'en-US':
      'Steps is a navigation bar that guides users through the steps of a task.',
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
  docUrl: 'https://antdv.com/components/steps-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model:current',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定当前步骤',
            'en-US': 'v-model:current',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '指定当前步骤，从 0 开始记数。在子 Step 元素中，可以通过 status 属性覆盖状态, 1.5.0 后支持 v-model',
            'en-US':
              'to set the current step, counting from 0. You can overwrite this state by using status of Step, support v-model after 1.5.0',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'direction',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定步骤条方向',
            'en-US': 'direction',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '指定步骤条方向。目前支持水平（horizontal）和竖直（vertical）两种方向',
            'en-US':
              'to specify the direction of the step bar, horizontal and vertical are currently supported',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'horizontal',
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
            'en-US': 'set the initial step, counting from 0',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'labelPlacement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定标签放置位置',
            'en-US': 'labelPlacement',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '指定标签放置位置，默认水平放图标右侧，可选vertical放图标下方',
            'en-US': 'support vertical title and description',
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
        name: 'progressDot',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '点状步骤条',
            'en-US': 'progressDot',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '点状步骤条，可以设置为一个 作用域插槽,labelPlacement 将强制为vertical',
            'en-US':
              'Steps with progress dot style, customize the progress dot by setting a scoped slot. labelPlacement will be vertical',
          },
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
        defaultValue: false,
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
              'change to vertical direction when screen width smaller than 532px',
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
            'zh-CN': '指定大小，目前支持普通（default）和迷你（small）',
            'en-US':
              'to specify the size of the step bar, default and small are currently supported',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'default',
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
              'to specify the status of current step, can be set to one of the following values: wait process finish error',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'process',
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
            'zh-CN': '步骤条类型，有 default 和 navigation 两种',
            'en-US':
              'Type of steps, can be set to one of the following values: default, navigation',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'default',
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
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                      {
                        name: 'description',
                        title: {
                          type: 'i18n',
                          'zh-CN': '描述',
                          'en-US': 'Description',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                      {
                        name: 'subTitle',
                        title: {
                          type: 'i18n',
                          'zh-CN': '子标题',
                          'en-US': 'Subtitle',
                        },
                        setter: 'StringSetter',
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
            "onChange(extParams) {\n  // Trigger when Step is changed\n  console.log('onChange', extParams)\n}",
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
        'zh-CN': '步骤条',
        'en-US': 'Steps',
      },
      screenshot: './screenshots/steps.webp',
      schema: {
        componentName: 'ASteps',
        props: {
          current: 1,
        },
        children: [
          {
            componentName: 'AStep',
            props: {
              title: '步骤一',
            },
          },
          {
            componentName: 'AStep',
            props: {
              title: '步骤二',
            },
          },
          {
            componentName: 'AStep',
            props: {
              title: '步骤三',
            },
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
