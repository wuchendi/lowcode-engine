import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (radio); see https://ant.design/components/radio-cn
const meta = {
  componentName: 'Radio.Group',
  title: '单选框 Group',
  group: 'Ant Design 组件',
  category: '数据录入',
  docUrl: 'https://ant.design/components/radio-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'block',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'block',
            'en-US': 'block',
          },
          tip: '将 RadioGroup 宽度调整为其父宽度的选项',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'buttonStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'buttonStyle',
            'en-US': 'buttonStyle',
          },
          tip: 'RadioButton 的风格样式，目前有描边和填色两种风格',
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'outline',
                value: 'outline',
              },
              {
                title: 'solid',
                value: 'solid',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'outline',
      },
      {
        name: 'defaultValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认选中的值',
            'en-US': 'defaultValue',
          },
          tip: '默认选中的值',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁选所有子单选器',
            'en-US': 'disabled',
          },
          tip: '禁选所有子单选器',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'name',
            'en-US': 'name',
          },
          tip: 'RadioGroup 下所有 input[type="radio"] 的 name 属性。若未设置，则将回退到随机生成的名称',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'options',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '以配置形式设置子元素',
            'en-US': 'options',
          },
          tip: '以配置形式设置子元素',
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
        name: 'optionType',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'optionType',
            'en-US': 'optionType',
          },
          tip: '用于设置 Radio options 类型',
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'default',
                value: 'default',
              },
              {
                title: 'button',
                value: 'button',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'default',
      },
      {
        name: 'orientation',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '排列方向',
            'en-US': 'orientation',
          },
          tip: '排列方向',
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
        defaultValue: 'horizontal',
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '大小',
            'en-US': 'size',
          },
          tip: '大小，只对按钮样式生效',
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
      },
      {
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '用于设置当前选中的值',
            'en-US': 'value',
          },
          tip: '用于设置当前选中的值',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'vertical',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '值为 true',
            'en-US': 'vertical',
          },
          tip: '值为 true，Radio Group 为垂直方向。与 orientation 同时存在，以 orientation 优先',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onChange',
          description: '选项变化时的回调函数',
          template:
            "onChange(...args) {\n  // 选项变化时的回调函数\n  console.log('onChange', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '单选框 Group',
      screenshot: './screenshots/radio-group.webp',
      schema: {
        componentName: 'Radio.Group',
        props: {
          options: [
            {
              label: '选项一',
              value: 'a',
            },
            {
              label: '选项二',
              value: 'b',
            },
          ],
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
