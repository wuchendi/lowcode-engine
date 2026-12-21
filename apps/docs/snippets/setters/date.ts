import type { FieldConfig } from '@cdlab996/lowcode-types'

// #region date
export const date: FieldConfig = {
  name: 'birthday',
  title: '日期',
  setter: { componentName: 'DateSetter', props: { format: 'YYYY-MM-DD' } },
}
// #endregion date

// #region date-time
export const dateTime: FieldConfig = {
  name: 'startAt',
  title: '开始时间',
  setter: {
    componentName: 'DateSetter',
    props: { showTime: true, format: 'YYYY-MM-DD HH:mm' },
  },
}
// #endregion date-time

// #region year
export const year: FieldConfig = {
  name: 'year',
  title: '年份',
  setter: { componentName: 'DateYearSetter', props: { format: 'YYYY' } },
}
// #endregion year

// #region month
export const month: FieldConfig = {
  name: 'month',
  title: '月份',
  setter: { componentName: 'DateMonthSetter', props: { format: 'YYYY-MM' } },
}
// #endregion month

// #region range
export const range: FieldConfig = {
  name: 'period',
  title: '有效期',
  display: 'block',
  setter: {
    componentName: 'DateRangeSetter',
    props: { format: 'YYYY-MM-DD', placeholder: ['开始', '结束'] },
  },
}
// #endregion range

// #region time
export const time: FieldConfig = {
  name: 'openAt',
  title: '营业时间',
  setter: { componentName: 'TimePicker', props: { format: 'HH:mm' } },
}
// #endregion time
