import type { RootSchema } from '@cdlab996/lowcode-types'

export const page: RootSchema = {
  componentName: 'Page',
  fileName: 'home',
  state: { count: 0 },
  methods: {
    add: {
      type: 'JSFunction',
      value: 'function () { this.setState({ count: this.state.count + 1 }) }',
    },
  },
  children: [
    {
      componentName: 'Button',
      props: {
        type: 'primary',
        onClick: { type: 'JSFunction', value: 'function () { this.add() }' },
      },
      children: {
        type: 'JSExpression',
        value: '"点了 " + this.state.count + " 次"',
      },
    },
  ],
}
