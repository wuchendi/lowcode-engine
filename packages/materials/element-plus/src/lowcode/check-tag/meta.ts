import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (tag); see https://element-plus.org/zh-CN/component/tag.html
const meta = {
  componentName: 'ElCheckTag',
  title: {
    type: 'i18n',
    'zh-CN': '标签 CheckTag',
    'en-US': 'Tag CheckTag',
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
  docUrl: 'https://element-plus.org/zh-CN/component/tag.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model:checked',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否选中',
            'en-US': 'Is checked',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否选中',
            'en-US': 'is checked',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'disabled',
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether the check-tag is disabled',
            'en-US': 'whether the check-tag is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'type',
            'en-US': 'Type of CheckTag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'type of CheckTag',
            'en-US': 'type of CheckTag',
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
                title: 'info',
                value: 'info',
              },
              {
                title: 'warning',
                value: 'warning',
              },
              {
                title: 'danger',
                value: 'danger',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'primary',
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onClick',
          description: {
            type: 'i18n',
            'zh-CN': '点击时触发',
            'en-US': 'Triggered on click',
          },
          template:
            "onClick(event, extParams) {\n  console.log('onClick', event)\n}",
        },
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '点击 Check Tag 时触发的事件',
            'en-US': 'triggers when Check Tag is clicked',
          },
          template:
            "onChange(...args, extParams) {\n  // triggers when Check Tag is clicked\n  console.log('onChange', ...args)\n}",
        },
      ],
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
        'zh-CN': '标签 CheckTag',
        'en-US': 'Tag CheckTag',
      },
      screenshot: './screenshots/check-tag.webp',
      schema: {
        componentName: 'ElCheckTag',
        props: {},
        children: '标签',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
