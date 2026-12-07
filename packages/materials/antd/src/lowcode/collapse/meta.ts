import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (collapse); see https://ant.design/components/collapse-cn
const meta = {
  componentName: 'Collapse',
  title: {
    type: 'i18n',
    'zh-CN': '折叠面板',
    'en-US': 'Collapse',
  },
  description: {
    type: 'i18n',
    'zh-CN': '可以折叠/展开的内容区域。',
    'en-US': 'A content area which can be collapsed and expanded.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data Display',
  },
  docUrl: 'https://ant.design/components/collapse-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'accordion',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '手风琴模式',
            'en-US': 'If true',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '手风琴模式',
            'en-US': 'If true, Collapse renders as Accordion',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'activeKey',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'activeKey',
            'en-US': 'activeKey',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前激活 tab 面板的 key',
            'en-US': 'Key of the active panel',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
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
        name: 'bordered',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '带边框风格的折叠面板',
            'en-US': 'bordered',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '带边框风格的折叠面板',
            'en-US':
              'Toggles rendering of the border around the collapse block',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'collapsible',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'collapsible',
            'en-US': 'collapsible',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '所有子面板是否可折叠或指定可折叠触发区域',
            'en-US':
              'Specify how to trigger Collapse. Either by clicking icon or by clicking any area in header or disable collapse functionality itself',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'header',
                value: 'header',
              },
              {
                title: 'icon',
                value: 'icon',
              },
              {
                title: 'disabled',
                value: 'disabled',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'defaultActiveKey',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '初始化选中面板的 key',
            'en-US': 'defaultActiveKey',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '初始化选中面板的 key',
            'en-US': 'Key of the initial active panel',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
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
        name: 'destroyOnHidden',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '销毁折叠隐藏的面板',
            'en-US': 'Destroy Inactive Panel',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '销毁折叠隐藏的面板',
            'en-US': 'Destroy Inactive Panel',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'expandIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义切换图标',
            'en-US': 'expandIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义切换图标',
            'en-US': 'Customize the collapse expand icon',
          },
        },
        setter: [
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
        name: 'expandIconPlacement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标位置',
            'en-US': 'Expand icon placement',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置图标位置',
            'en-US': 'Set expand icon placement',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'start',
                value: 'start',
              },
              {
                title: 'end',
                value: 'end',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'start',
      },
      {
        name: 'ghost',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '使折叠面板透明且无边框',
            'en-US': 'ghost',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '使折叠面板透明且无边框',
            'en-US':
              'Make the collapse borderless and its background transparent',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '折叠面板大小',
            'en-US': 'The size of collapse',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置折叠面板大小',
            'en-US': 'Set the size of collapse',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'large',
                value: 'large',
              },
              {
                title: 'medium',
                value: 'medium',
              },
              {
                title: 'small',
                value: 'small',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'medium',
      },
      {
        name: 'items',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '折叠项目内容',
            'en-US': 'Collapse items content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '折叠项目内容',
            'en-US': 'collapse items content',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: {
                componentName: 'ObjectSetter',
                initialValue: {
                  type: 'JSFunction',
                  value:
                    '() => ({"key":Math.random().toString(36).slice(2, 8),"label":"面板","children":"内容"})',
                },
                props: {
                  config: {
                    items: [
                      {
                        name: 'key',
                        title: {
                          type: 'i18n',
                          'zh-CN': '唯一标识',
                          'en-US': 'Key',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                      {
                        name: 'label',
                        title: {
                          type: 'i18n',
                          'zh-CN': '文本',
                          'en-US': 'Label',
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
                        name: 'children',
                        title: {
                          type: 'i18n',
                          'zh-CN': '内容',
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
                      },
                      {
                        name: 'extra',
                        title: {
                          type: 'i18n',
                          'zh-CN': '额外内容',
                          'en-US': 'Extra',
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
                        name: 'showArrow',
                        title: {
                          type: 'i18n',
                          'zh-CN': '是否显示箭头',
                          'en-US': 'Show arrow',
                        },
                        setter: 'BoolSetter',
                      },
                      {
                        name: 'forceRender',
                        title: {
                          type: 'i18n',
                          'zh-CN': '强制渲染',
                          'en-US': 'Force render',
                        },
                        setter: 'BoolSetter',
                      },
                      {
                        name: 'collapsible',
                        title: {
                          type: 'i18n',
                          'zh-CN': '触发区域',
                          'en-US': 'Collapsible',
                        },
                        setter: {
                          componentName: 'RadioGroupSetter',
                          props: {
                            options: [
                              {
                                title: 'header',
                                value: 'header',
                              },
                              {
                                title: 'icon',
                                value: 'icon',
                              },
                              {
                                title: 'disabled',
                                value: 'disabled',
                              },
                            ],
                          },
                        },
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
            'zh-CN': '切换面板的回调',
            'en-US': 'Callback function executed when active panel is changed',
          },
          template:
            "onChange(...args) {\n  // Callback function executed when active panel is changed\n  console.log('onChange', ...args)\n}",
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
        'zh-CN': '折叠面板',
        'en-US': 'Collapse',
      },
      screenshot: './screenshots/collapse.webp',
      schema: {
        componentName: 'Collapse',
        props: {
          items: [
            {
              key: '1',
              label: '面板一',
              children: '内容一',
            },
            {
              key: '2',
              label: '面板二',
              children: '内容二',
            },
          ],
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
