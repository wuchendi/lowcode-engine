import { defineSetter, EngineContext } from '@cdlab996/lowcode-engine'
import type { SetterProps } from '@cdlab996/lowcode-types'
import { Select } from 'antd'
import React, { useContext, useState } from 'react'
import { currentRoot } from '../../utils'
import { cleared } from '../../value'

/** The classes in the CSS of a page. */
function classNames(css = ''): string[] {
  return (css.match(/\.?\w+[^{]+\{[^}]*\}/g) ?? [])
    .filter((rule) => rule[0] === '.')
    .map((rule) => rule.slice(1).split(/[{:]/)[0].trim())
}

function ClassNameSetter({ field, value, onChange }: SetterProps<string>) {
  const { project } = useContext(EngineContext)!
  const [options] = useState(() =>
    classNames(currentRoot(project as never)?.css as string | undefined).map(
      (name) => ({ value: name, label: name }),
    ),
  )
  return (
    <Select
      style={{ width: '100%' }}
      aria-label="tag mode"
      mode="tags"
      options={options}
      onChange={(names: string[]) =>
        onChange(names.join(' ') || cleared(field, ''))
      }
      value={value ? value.split(' ') : []}
    />
  )
}

export default defineSetter({
  name: 'ClassNameSetter',
  component: ClassNameSetter,
})
