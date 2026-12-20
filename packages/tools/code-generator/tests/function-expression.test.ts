import { describe, expect, it } from 'vitest'
import { generateProject } from '../src'
import { toCode } from '../src/value'
import { packages } from './fixtures'

const source = 'function (event) { this.setState({ clicked: true }) }'
const jsFunction = { type: 'JSFunction', value: source }
/** The other spelling of a function, read like the renderers read it. */
const functionExpression = {
  type: 'JSExpression',
  extType: 'function',
  value: source,
}

async function page(
  options: { framework: 'vue'; vue: 2 | 3 } | { framework: 'react' },
  handler: unknown,
) {
  const { files } = await generateProject(
    {
      version: '1.0.0',
      componentsMap: [],
      componentsTree: [
        {
          componentName: 'Page',
          fileName: 'index',
          props: {},
          methods: { submit: handler },
          lifeCycles: { mounted: handler, componentDidMount: handler },
          children: [
            {
              componentName: 'VanButton',
              props: { onClick: handler, formatter: handler },
            },
          ],
        },
      ],
    } as never,
    { ...options, packages },
  )
  return files[
    options.framework === 'vue' ? 'src/pages/index.vue' : 'src/pages/index.jsx'
  ]
}

describe("a JSExpression with extType 'function'", () => {
  it('is code of a function, not of an expression', () => {
    const options = {
      expression: (code: string) => `expression(${code})`,
      fn: (code: string) => `fn(${code})`,
    }
    expect(toCode(functionExpression, options)).toBe(`fn(${source})`)
    expect(toCode({ on: functionExpression }, options)).toBe(
      toCode({ on: jsFunction }, options),
    )
  })

  it.each([
    { framework: 'vue', vue: 3 },
    { framework: 'vue', vue: 2 },
    { framework: 'react' },
  ] as const)(
    'generates the page of a JSFunction ($framework $vue)',
    async (options) => {
      const expected = await page(options, jsFunction)
      expect(expected).toContain('clicked: true')
      expect(await page(options, functionExpression)).toBe(expected)
    },
  )
})
