import { definePlugin, defineSetter } from '@cdlab996/lowcode-engine'
import type { FieldConfig, SetterProps } from '@cdlab996/lowcode-types'
import { Rate } from 'antd'

// #region setter
const Rating = ({
  value,
  onChange,
  max = 5,
}: SetterProps<number> & { max?: number }) => (
  <Rate count={max} value={value} onChange={(n) => onChange(n || undefined)} />
)

export const RatingSetter = defineSetter({
  name: 'RatingSetter',
  title: '评分',
  component: Rating,
  valueTypes: ['number'],
})

export const Setters = definePlugin({
  name: 'mySetters',
  setup({ setters }) {
    setters.register(RatingSetter)
  },
})
// #endregion setter

// #region meta
export const field: FieldConfig = {
  name: 'score',
  title: '评分',
  setter: { componentName: 'RatingSetter', props: { max: 10 } },
}
// #endregion meta
