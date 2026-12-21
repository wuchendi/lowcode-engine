import type {
  DocumentNode,
  FieldConfig,
  SettingField,
} from '@cdlab996/lowcode-types'

interface Item {
  primaryKey?: string
  title?: string
}

const keyOf = (child: DocumentNode) =>
  String(child.getPropValue('primaryKey') ?? child.id)

/** 子节点 → 列表 */
export const getValue = (target: SettingField): Item[] =>
  target.node?.children?.map((child) => ({
    primaryKey: keyOf(child),
    title: child.getPropValue('title'),
  })) ?? []

/** 列表 → 子节点 */
export const setValue = (target: SettingField, value: Item[] = []) => {
  const { node } = target
  if (!node?.children) return
  const existing = new Map(
    (node.children.map((child) => child) ?? []).map((child) => [
      keyOf(child),
      child,
    ]),
  )
  const keys = new Set(value.map((item) => String(item.primaryKey)))

  for (const [key, child] of existing) {
    if (!keys.has(key)) child.remove()
  }
  value.forEach((item, index) => {
    const old = existing.get(String(item.primaryKey))
    old?.setPropValue('title', item.title)
    const child =
      old ??
      node.document?.createNode({
        componentName: 'TabPane',
        props: { ...item },
      })
    // 已有的子节点会移动到 index，新的会插入
    if (child) node.children?.insert(child, index)
  })
}

export const field: FieldConfig = {
  name: 'items',
  title: '标签页',
  setter: {
    componentName: 'ArraySetter',
    props: {
      itemSetter: {
        componentName: 'ObjectSetter',
        initialValue: { title: '标签' },
        props: {
          config: {
            items: [
              {
                name: 'title',
                title: '标题',
                setter: 'StringSetter',
                isRequired: true,
              },
            ],
          },
        },
      },
    },
  },
  extraProps: { getValue, setValue },
}
