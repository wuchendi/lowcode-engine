import type { NodeSchema, PageSchema } from '@cdlab996/lowcode-types'

/** 按字段生成一个表单页 */
export function formPage(fields: { name: string; label: string }[]) {
  const items = fields.map(
    ({ name, label }): NodeSchema => ({
      componentName: 'Form.Item',
      props: { name, label },
      children: [{ componentName: 'Input' }],
    }),
  )
  const page: PageSchema = {
    componentName: 'Page',
    fileName: '/form',
    children: [{ componentName: 'Form', children: items }],
  }
  return page
}
