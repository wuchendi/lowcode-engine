import type { ComponentMetadata } from '@cdlab996/lowcode-types'

const meta: ComponentMetadata = {
  componentName: 'XButton',
  title: '按钮',
  group: '我的组件',
  category: '基础',
  configure: {
    props: [
      { name: 'text', title: '文字', setter: 'StringSetter' },
      {
        name: 'size',
        title: { label: '尺寸', tip: '按钮的高度和字号' },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              { title: '大', value: 'large' },
              { title: '小', value: 'small' },
            ],
          },
        },
        defaultValue: 'small',
      },
      {
        name: 'color',
        title: '颜色',
        setter: 'ColorSetter',
        // 只在大按钮上显示这一项
        condition: (target) => target.top.getPropValue('size') === 'large',
      },
    ],
    supports: {
      style: true,
      loop: true,
      condition: true,
      events: [{ name: 'onClick', description: '点击时触发' }],
    },
  },
  snippets: [
    {
      title: '按钮',
      schema: { componentName: 'XButton', props: { text: '按钮' } },
    },
  ],
}

export default meta
