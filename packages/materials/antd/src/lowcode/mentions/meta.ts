import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (mentions); see https://ant.design/components/mentions-cn
const meta = {
  componentName: 'Mentions',
  title: '提及',
  group: 'Ant Design 组件',
  category: '数据录入',
  docUrl: 'https://ant.design/components/mentions-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'allowClear',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示清除按钮',
            'en-US': 'allowClear',
          },
          tip: '是否显示清除按钮',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'autoSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自适应内容高度',
            'en-US': 'autoSize',
          },
          tip: '自适应内容高度，可设置为 true | false 或对象：{ minRows: 2, maxRows: 6 }',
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
        name: 'defaultValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认值',
            'en-US': 'defaultValue',
          },
          tip: '默认值',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'filterOption',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义过滤逻辑',
            'en-US': 'filterOption',
          },
          tip: '自定义过滤逻辑',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'getPopupContainer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'getPopupContainer',
            'en-US': 'getPopupContainer',
          },
          tip: '指定建议框挂载的 HTML 节点',
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '加载中状态',
            'en-US': 'loading',
          },
          tip: '加载中状态',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'notFoundContent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当下拉列表为空时显示的内容',
            'en-US': 'notFoundContent',
          },
          tip: '当下拉列表为空时显示的内容',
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
        supportVariable: true,
      },
      {
        name: 'placement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '弹出层展示位置',
            'en-US': 'placement',
          },
          tip: '弹出层展示位置',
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
        name: 'popupRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义下拉菜单渲染',
            'en-US': 'popupRender',
          },
          tip: '自定义下拉菜单渲染',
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
        name: 'prefix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '触发关键字',
            'en-US': 'prefix',
          },
          tip: '设置触发关键字',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'split',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选中项前后分隔符',
            'en-US': 'split',
          },
          tip: '设置选中项前后分隔符',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '控件大小',
            'en-US': 'size',
          },
          tip: '控件大小',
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
        name: 'status',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '校验状态',
            'en-US': 'status',
          },
          tip: '设置校验状态',
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'error',
                value: 'error',
              },
              {
                title: 'warning',
                value: 'warning',
              },
              {
                title: 'success',
                value: 'success',
              },
              {
                title: 'validating',
                value: 'validating',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'validateSearch',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义搜索文本的校验逻辑',
            'en-US': 'validateSearch',
          },
          tip: '自定义搜索文本的校验逻辑，返回 false 时不显示建议列表',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '值',
            'en-US': 'value',
          },
          tip: '设置值',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'variant',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '形态变体',
            'en-US': 'variant',
          },
          tip: '形态变体',
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'outlined',
                value: 'outlined',
              },
              {
                title: 'borderless',
                value: 'borderless',
              },
              {
                title: 'filled',
                value: 'filled',
              },
              {
                title: 'underlined',
                value: 'underlined',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'outlined',
      },
      {
        name: 'options',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选项配置',
            'en-US': 'options',
          },
          tip: '选项配置',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'placeholder',
            'en-US': 'placeholder',
          },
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
          name: 'onBlur',
          description: '失去焦点时触发',
          template:
            "onBlur(...args) {\n  // 失去焦点时触发\n  console.log('onBlur', ...args)\n}",
        },
        {
          name: 'onChange',
          description: '值改变时触发',
          template:
            "onChange(...args) {\n  // 值改变时触发\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onClear',
          description: '按下清除按钮的回调',
          template:
            "onClear(...args) {\n  // 按下清除按钮的回调\n  console.log('onClear', ...args)\n}",
        },
        {
          name: 'onFocus',
          description: '获得焦点时触发',
          template:
            "onFocus(...args) {\n  // 获得焦点时触发\n  console.log('onFocus', ...args)\n}",
        },
        {
          name: 'onResize',
          description: 'resize 回调',
          template:
            "onResize(...args) {\n  // resize 回调\n  console.log('onResize', ...args)\n}",
        },
        {
          name: 'onSearch',
          description: '搜索时触发',
          template:
            "onSearch(...args) {\n  // 搜索时触发\n  console.log('onSearch', ...args)\n}",
        },
        {
          name: 'onSelect',
          description: '选择选项时触发',
          template:
            "onSelect(...args) {\n  // 选择选项时触发\n  console.log('onSelect', ...args)\n}",
        },
        {
          name: 'onPopupScroll',
          description: '滚动时触发',
          template:
            "onPopupScroll(...args) {\n  // 滚动时触发\n  console.log('onPopupScroll', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '提及',
      screenshot: './screenshots/mentions.webp',
      schema: {
        componentName: 'Mentions',
        props: {
          style: {
            width: '200px',
          },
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
