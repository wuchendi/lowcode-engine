import { Collapse } from 'antd'
import React from 'react'

interface Props {
  name: string
  children?: React.ReactNode
}

/** A category of components: a collapsible antd panel, open by default. */
export default function Category({ name, children }: Props) {
  return (
    <Collapse
      className="lowcode-component-category lc-group-collapse"
      size="small"
      ghost
      defaultActiveKey={['category']}
      items={[
        {
          key: 'category',
          label: name,
          children,
          styles: { body: { padding: 0 } },
        },
      ]}
    />
  )
}
