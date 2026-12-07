import { describe, expect, it } from 'vitest'
import { generateProject } from '../src'

const HTML = `<p class="a" id='b'>{{ x }} &amp; <br>\n  two</p></template>`

const schema = {
  version: '1.0.0',
  // Exported schemas list components without a package
  componentsMap: [{ devMode: 'lowCode', componentName: 'HtmlContent' }],
  componentsTree: [
    {
      componentName: 'Page',
      fileName: 'home',
      props: {},
      state: { html: 'x' },
      children: [
        { componentName: 'h1', props: { children: 'Title' } },
        {
          componentName: 'HtmlContent',
          props: {
            html: HTML,
            className: 'c',
            sandbox: 'allow-scripts',
            SRC: 'evil',
            srcDoc: 'evil',
            'v-html': 'evil',
            dangerouslySetInnerHTML: { __html: 'evil' },
            domProps: { srcdoc: 'evil' },
            onLoad: 'evil',
            children: 'evil',
          },
        },
        {
          componentName: 'HtmlContent',
          props: { html: { type: 'JSExpression', value: 'this.state.html' } },
        },
      ],
    },
  ],
} as never

const outputs = [
  { options: { framework: 'vue', vue: 2 }, file: 'home.vue', attr: ':srcdoc=' },
  { options: { framework: 'vue', vue: 3 }, file: 'home.vue', attr: ':srcdoc=' },
  { options: { framework: 'react' }, file: 'home.jsx', attr: 'srcDoc=' },
] as const

describe('HtmlContent', () => {
  for (const { options, file, attr } of outputs) {
    for (const format of [false, true]) {
      it(`is a sandboxed iframe: ${JSON.stringify(options)}, format ${format}`, async () => {
        const { files, warnings } = await generateProject(schema, {
          ...options,
          packages: [],
          format,
        })
        const code = files[`src/pages/${file}`]
        expect(warnings).toEqual([])
        expect(code.match(/<iframe\s+sandbox=""/g)).toHaveLength(2)
        expect(code.split(attr)).toHaveLength(3)
        expect(code).not.toMatch(/evil|allow-scripts|HtmlContent/)
        expect(code).toContain('\\n  two')
        expect(code).toMatch(/<h1>\s*Title\s*<\/h1>/)
      })
    }
  }
})
