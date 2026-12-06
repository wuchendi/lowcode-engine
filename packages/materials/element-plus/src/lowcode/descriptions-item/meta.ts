import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (descriptions); see https://element-plus.org/zh-CN/component/descriptions.html
const meta = {
  componentName: 'ElDescriptionsItem',
  title: {
    type: 'i18n',
    'zh-CN': '描述列表 DescriptionsItem',
    'en-US': 'Descriptions DescriptionsItem',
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
  docUrl: 'https://element-plus.org/zh-CN/component/descriptions.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'label',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标签文本',
            'en-US': 'Label text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标签文本',
            'en-US': 'label text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'span',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列的数量',
            'en-US': 'Colspan of column',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列的数量',
            'en-US': 'colspan of column',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 1,
      },
      {
        name: 'rowspan',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'rowspan',
            'en-US': 'rowspan',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'the number of rows a cell should span',
            'en-US': 'the number of rows a cell should span',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 1,
      },
      {
        name: 'width',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列的宽度',
            'en-US': 'Column width',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '列的宽度，不同行相同列的宽度按最大值设定（如无 border ，宽度包含标签与内容）',
            'en-US':
              'column width, the width of the same column in different rows is set by the max value (If no border, width contains label and content)',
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
        name: 'minWidth',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列的最小宽度',
            'en-US': 'Column minimum width',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '列的最小宽度，与 width 的区别是 width 是固定的，min-width 会把剩余宽度按比例分配给设置了 min-width 的列（如无 border，宽度包含标签与内容）',
            'en-US':
              'column minimum width, columns with width has a fixed width, while columns with min-width has a width that is distributed in proportion (If noborder, width contains label and content)',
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
        name: 'labelWidth',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'labelWidth',
            'en-US': 'Column label width',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'column label width, if not set, it will be the same as the width of the column. Higher priority than the label-width of Descriptions',
            'en-US':
              'column label width, if not set, it will be the same as the width of the column. Higher priority than the label-width of Descriptions',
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
        name: 'align',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列的内容对齐方式',
            'en-US': 'Column content alignment',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列的内容对齐方式（如无 border，对标签和内容均生效）',
            'en-US':
              'column content alignment (If no border, effective for both label and content)',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'left',
                value: 'left',
              },
              {
                title: 'center',
                value: 'center',
              },
              {
                title: 'right',
                value: 'right',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'left',
      },
      {
        name: 'labelAlign',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列的标签对齐方式',
            'en-US': 'Column label alignment',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '列的标签对齐方式，若不设置该项，则使用内容的对齐方式（如无 border，请使用 align 参数）',
            'en-US':
              'column label alignment, if omitted, the value of the above align attribute will be applied (If no border, please use align attribute)',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'left',
                value: 'left',
              },
              {
                title: 'center',
                value: 'center',
              },
              {
                title: 'right',
                value: 'right',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'className',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列的内容自定义类名',
            'en-US': 'className',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列的内容自定义类名',
            'en-US': 'column content custom class name',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'labelClassName',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'labelClassName',
            'en-US': 'labelClassName',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'column label custom class name',
            'en-US': 'column label custom class name',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
      nestingRule: {
        parentWhitelist: ['ElDescriptions'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '描述列表 DescriptionsItem',
        'en-US': 'Descriptions DescriptionsItem',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'ElDescriptionsItem',
        props: {},
        children: '描述列表',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
