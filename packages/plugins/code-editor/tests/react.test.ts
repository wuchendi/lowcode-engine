// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { react } from '../src/frameworks/react'

const code = `import { useEffect, useState } from 'react';
import { usePage } from 'lowcode';

export default function Page(props) {
  const [state, setState] = useState({
    count: 1,
    title: 'Hello',
    list: [1, 2],
    now: Date.now(),
  });
  const { dataSourceMap, utils: u } = usePage();

  useEffect(() => {
    load(props.id);
    return () => {
      u.log('bye');
    };
  }, []);

  async function load(id) {
    const list = await dataSourceMap.list.load({ id });
    setState({ list });
  }

  const onClick = (e) => {
    const state = 'local';
    setState({ count: 2, state });
  };
}
`

const fn = (value: string) => ({ type: 'JSFunction', value })

describe('react source: function component', () => {
  it('reads the state, the mount effect and the functions', () => {
    const { state, methods, lifeCycles } = react.transform('page', code, {})
    expect(state).toEqual({
      count: 1,
      title: 'Hello',
      list: [1, 2],
      now: { type: 'JSExpression', value: 'Date.now()' },
    })
    expect(lifeCycles).toEqual({
      componentDidMount: fn(
        'function () {\n    this.load(this.props.id);\n  }',
      ),
      componentWillUnmount: fn(
        "function () {\n      this.utils.log('bye');\n    }",
      ),
    })
    expect(methods).toEqual({
      load: fn(
        'async function load(id) {\n    const list = await this.dataSourceMap.list.load({ id });\n    this.setState({ list });\n  }',
      ),
      // A local name shadows the page's
      onClick: fn(
        "function (e) {\n    const state = 'local';\n    this.setState({ count: 2, state });\n  }",
      ),
    })
  })

  it('writes the code of a schema without source, and reads it back', () => {
    const schema = {
      componentName: 'Page',
      state: { count: 1, now: { type: 'JSExpression', value: 'Date.now()' } },
      lifeCycles: {
        componentDidMount: fn('function () {\n  this.load();\n}'),
        componentWillUnmount: fn('function () {\n  this.utils.log(1);\n}'),
      },
      methods: {
        load: fn(
          'async function load() {\n  const list = await this.dataSourceMap.list.load();\n  this.setState({ list });\n}',
        ),
      },
    }
    const written = react.initialCode(schema as never)
    expect(written).toContain('export default function Page(props) {')
    expect(written).toContain('const [state, setState] = useState({')
    expect(written).toContain('const { dataSourceMap, utils } = usePage();')
    expect(written).toContain('  useEffect(() => {\n    load();\n')
    expect(written).toContain(
      '  async function load() {\n    const list = await dataSourceMap.list.load();\n    setState({ list });\n  }',
    )
    const read = react.transform('page', written, {})
    expect(read.state).toEqual(schema.state)
    expect(read.methods.load).toEqual(
      fn(
        'async function load() {\n    const list = await this.dataSourceMap.list.load();\n    this.setState({ list });\n  }',
      ),
    )
    expect(Object.keys(read.lifeCycles)).toEqual([
      'componentDidMount',
      'componentWillUnmount',
    ])
  })

  it('declares the props destructured from the parameter', () => {
    const source = `export default function Page({ title, count: n }) {
  function show() {
    return title + n;
  }
}
`
    const read = react.transform('page', source, {})
    expect(read.meta).toEqual({ props: ['title', 'count'] })
    expect(read.methods.show).toEqual(
      fn(
        'function show() {\n    return this.props.title + this.props.count;\n  }',
      ),
    )
    expect(react.transform('page', code, {}).meta).toEqual({
      props: undefined,
    })
    expect(() =>
      react.transform(
        'page',
        "export default function Page({ title = 'x' }) {}",
        {},
      ),
    ).toThrow(/default/)

    const other = react.transform(
      'page',
      'export default function Page({ title, ...rest }) {\n  function f() {\n    return rest.n;\n  }\n}\n',
      {},
    )
    expect(other.meta).toEqual({ props: ['title'] })
    expect(other.methods.f).toEqual(
      fn('function f() {\n    return this.props.n;\n  }'),
    )
    expect(
      react.initialCode({
        componentName: 'Component',
        meta: { props: ['title'] },
        methods: { f: fn('function f() { return this.props.n }') },
      } as never),
    ).toContain('export default function Page({ title, ...props }) {')

    const written = react.initialCode({
      componentName: 'Component',
      meta: { props: ['title', 'count'] },
    } as never)
    expect(written).toContain(
      'export default function Page({ title, count }) {',
    )
    expect(react.transform('page', written, {}).meta).toEqual({
      props: ['title', 'count'],
    })
  })

  it('starts a new page with a state', () => {
    const written = react.initialCode({ componentName: 'Page' } as never)
    expect(react.transform('page', written, {}).state).toEqual({
      text: 'Hello LowCode',
    })
  })

  it('refuses what the renderer cannot run', () => {
    const page = (body: string) =>
      `export default function Page() {\n${body}\n}`
    expect(() => react.transform('page', page('  return <div />'), {})).toThrow(
      /JSX/,
    )
    expect(() => react.transform('page', page('  return null'), {})).toThrow(
      /return/,
    )
    expect(() =>
      react.transform('page', page('  useEffect(() => {}, [a])'), {}),
    ).toThrow(/useEffect/)
    expect(() =>
      react.transform('page', page('  const x = useMemo(() => 1)'), {}),
    ).toThrow(/useMemo/)
    expect(() => react.transform('page', 'const a = 1', {})).toThrow(
      /export default function/,
    )
  })

  it('adds an event handler as a function once', () => {
    const added = react.insertFunction(code, {
      functionName: 'onSubmit',
      template: 'onSubmit(...args) {\n  console.log(args);\n}',
    })
    expect(added).toContain(
      '  function onSubmit(...args) {\n    console.log(args);\n  }\n}\n',
    )
    expect(Object.keys(react.transform('page', added, {}).methods)).toEqual([
      'load',
      'onClick',
      'onSubmit',
    ])
    expect(react.insertFunction(added, { functionName: 'onSubmit' })).toBe(
      added,
    )
  })
})
