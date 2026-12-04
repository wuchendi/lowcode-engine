import { Collapse } from 'antd'
import * as React from 'react'

interface SectionProps {
  title: React.ReactNode
  className?: string
  children?: React.ReactNode
}

/** A collapsible section of the style setter, open at first. */
export default ({ title, className, children }: SectionProps) => (
  <Collapse
    className="ext-style-section lc-group-collapse"
    size="small"
    ghost
    defaultActiveKey={['0']}
    items={[{ key: '0', label: title, className, children }]}
  />
)
