import { notification } from 'antd'
import * as React from 'react'
import { intl } from './locale'

type Title = 'injectedComponents' | 'injectedPlugins'
type Label = 'component' | 'designerPlugin' | 'setter'

/** Tells the user which resources were injected, one `[label, name]` row each. */
export function notifyInjected(title: Title, rows: [Label, string][]) {
  notification.success({
    title: intl(title),
    description: (
      <div>
        {rows.map(([label, name]) => (
          <p key={`${label}:${name}`}>
            {intl(label)}
            <b>{name}</b>
          </p>
        ))}
      </div>
    ),
  })
}
