import { definePlugin, defineSetter } from '@cdlab996/lowcode-engine'
import type { FieldConfig } from '@cdlab996/lowcode-types'
import { Input } from 'antd'

// #region register
const PhoneSetter = defineSetter<string>({
  name: 'PhoneSetter',
  title: '手机号',
  valueTypes: ['string'],
  component: ({ value, onChange, placeholder }) => (
    <Input
      value={value}
      maxLength={11}
      placeholder={placeholder}
      onChange={(event) => onChange(event.target.value || undefined)}
    />
  ),
})

export const Setters = definePlugin({
  name: 'setters',
  setup({ setters }) {
    setters.register([PhoneSetter])
  },
})
// #endregion register

// #region field
export const max: FieldConfig = {
  name: 'max',
  title: '最大值',
  setter: 'NumberSetter',
  // 选择了“数字”才显示
  condition: (field) => field.top.getPropValue('type') === 'number',
  // 最小值超过它时，一起改
  setValue: (field, value) => {
    if (field.top.getPropValue('min') > value) {
      field.top.setPropValue('min', value)
    }
  },
}
// #endregion field
