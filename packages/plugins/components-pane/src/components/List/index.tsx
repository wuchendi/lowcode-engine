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
      styles={{ body: { display: 'flex', flexWrap: 'wrap', padding: 0 } }}
    >
      {children}
    </Card>
  )
}
