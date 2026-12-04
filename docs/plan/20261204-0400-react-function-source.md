# 20261204-0400-react-function-source Function component syntax in the React source panel

- **status**: completed
- **createdAt**: 2026-12-04 04:00
- **approvedAt**: 2026-12-04 04:10
- **relatedTask**: 20261204-0400-react-function-source

## Context

`code-editor/src/frameworks/react.ts` reads `export default class Page
extends Component` (state field, methods, lifecycle methods). The React
renderer is class based: it runs `state`, `methods` and `lifeCycles` of the
schema with `this` as the page (state, setState, props, utils, constants,
dataSourceMap, reloadDataSource, i18n, methods).

## Approach

```js
import { useEffect, useState } from 'react'
import { usePage } from 'lowcode'

export default function Page(props) {
  const [state, setState] = useState({ count: 0 })
  const { utils, dataSourceMap } = usePage()

  useEffect(() => {
    load()
    return () => {}
  }, [])

  async function load() {
    const list = await dataSourceMap.list.load()
    setState({ list })
  }

  function onClick() {
    setState({ count: state.count + 1 })
  }
}
```

- `const [state, setState] = useState({...})` -> `state`.
- `useEffect(fn, [])` -> `componentDidMount`, its returned function ->
  `componentWillUnmount`; other effects are refused.
- Functions of the body (declarations, `const f = () => {}` / `function`) ->
  `methods`.
- On save, references to `state`, `setState`, `props`, the names
  destructured from `usePage()` and the methods (not shadowed) become
  `this.<name>` in the saved functions; `this.<name>` in a saved schema
  becomes `<name>` when the code is written from it.
- No JSX, no `return`, no other hooks or top-level code: refused with a
  message. Monaco declarations for `react` (`useState`, `useEffect`) and
  `lowcode` (`usePage`).
- Designer-created event handlers are added as `function name(...args)`.

## Steps

1. Tests first: read / write round trip, rewriting, refusals, insertion.
2. Replace the class reader / writer; React E2E updated (state, method,
   mount effect run in the preview).
3. README, changelog.

## Risks

- Scope analysis: a local variable shadowing a page name keeps its name;
  covered by tests.
