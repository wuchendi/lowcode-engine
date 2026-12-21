import type { ComponentMetadata } from '@cdlab996/lowcode-types'

const meta: ComponentMetadata = {
  componentName: 'XPanel',
  title: '折叠面板',
  group: '我的组件',
  category: '布局',
  // #region configure
  configure: {
    // #region props
    props: [
      {
        name: 'title',
        title: '标题',
        setter: 'StringSetter',
        defaultValue: '面板',
      },
      {
        name: 'status',
        title: { label: '状态', tip: 'warning 时边框是黄色' },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              { title: '普通', value: 'normal' },
              { title: '警告', value: 'warning' },
            ],
          },
        },
        defaultValue: 'normal',
      },
      {
        name: 'tags',
        title: '标签',
        display: 'block',
        setter: {
          componentName: 'ArraySetter',
          props: {
            itemSetter: {
              componentName: 'ObjectSetter',
              initialValue: { text: '标签' },
              props: {
                config: {
                  items: [
                    {
                      name: 'text',
                      title: '文字',
                      setter: 'StringSetter',
                      isRequired: true,
                    },
                  ],
                },
              },
            },
          },
        },
      },
      {
        name: 'extra',
        title: '右侧内容',
        setter: {
          componentName: 'SlotSetter',
          initialValue: { type: 'JSSlot', value: [] },
        },
      },
    ],
    // #endregion props
    // #region component
    component: {
      isContainer: true,
      nestingRule: {
        // 面板里不能再放面板
        childWhitelist: (child) => child.componentName !== 'XPanel',
      },
    },
    supports: {
      style: true,
      events: [{ name: 'onToggle', description: '展开或收起时触发' }],
    },
    // #endregion component
  },
  // #endregion configure
  // #region snippets
  snippets: [
    {
      title: '折叠面板',
      schema: { componentName: 'XPanel', props: { title: '基本信息' } },
    },
    {
      title: '警告面板',
      schema: {
        componentName: 'XPanel',
        props: {
          title: '请注意',
          status: 'warning',
          tags: [{ text: '重要' }],
        },
      },
    },
  ],
  // #endregion snippets
}

export default meta
