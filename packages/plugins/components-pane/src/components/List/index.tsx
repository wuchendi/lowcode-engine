import { Card } from 'antd'
import React from 'react'

interface Props {
  children?: React.ReactNode
}

/** The components of a category: the grid of an antd Card. */
export default function List({ children }: Props) {
  return (
    <Card
      variant="borderless"
      // flat under its category header; the grid's top line covers the
      // header's bottom rule instead of doubling it
      style={{ borderRadius: 0, boxShadow: 'none', marginTop: -1 }}
      styles={{ body: { display: 'flex', flexWrap: 'wrap', padding: 0 } }}
    >
      {children}
    </Card>
  )
}
