import { transformWithOxc } from 'vite'
import { describe, expect, it } from 'vitest'
import { compileScript, compileTemplate, parse } from 'vue/compiler-sfc'
import type { MaterialPackage } from '../src'
import { generateProject } from '../src'

/** A material whose `Glyph` is the export of `@scope/glyphs` named by `name`. */
const packages: MaterialPackage[] = [
  {
    package: 'materials',
    codegen: {
      exports: {
        XButton: { package: 'ui', exportName: 'XButton' },
        Moon: { package: 'ui', exportName: 'Moon' },
        Glyph: {
          package: '@scope/glyphs',
          exportProp: 'name',
          exportNames: ['Star', 'Sun', 'Moon', 'Fragment'],
        },
      },
      styles: ['ui/index.css'],
      dependencies: { ui: '1.0.0', '@scope/glyphs': '2.0.0' },
    },
  },
]

const glyph = (name: unknown, rest: object = {}, props: object = {}) => ({
  componentName: 'Glyph',
  props: { name, ...props },
  ...rest,
})
const slot = (...value: object[]) => ({ type: 'JSSlot', value })
const expr = (value: string) => ({ type: 'JSExpression', value })

interface Options {
  root?: object
  blocks?: object[]
  componentsMap?: object[]
}
const schemaOf = (children: unknown[], options: Options = {}) =>
  ({
    version: '1.0.0',
    componentsMap: options.componentsMap ?? [],
    componentsTree: [
      { componentName: 'Page', fileName: 'home', children, ...options.root },
      ...(options.blocks ?? []),
    ],
  }) as never

async function compileVue(source: string) {
  const { descriptor, errors } = parse(source, { filename: 'home.vue' })
  expect(errors).toEqual([])
  compileScript(descriptor, { id: 'home' })
  const { errors: template } = compileTemplate({
    source: descriptor.template?.content ?? '',
    filename: 'home.vue',
    id: 'home',
    compilerOptions: { prefixIdentifiers: true },
  })
  expect(template).toEqual([])
}

const targets = [
  {
    target: 'Vue 2',
    vue: true,
    file: 'src/pages/home.vue',
    options: { framework: 'vue', vue: 2 } as const,
    compile: compileVue,
  },
  {
    target: 'Vue 3',
    vue: true,
    file: 'src/pages/home.vue',
    options: { framework: 'vue', vue: 3 } as const,
    compile: compileVue,
  },
  {
    target: 'React',
    vue: false,
    file: 'src/pages/home.jsx',
    options: { framework: 'react' } as const,
    // Duplicate imports and declarations are errors
    compile: async (source: string) => {
      await transformWithOxc(source, 'home.jsx')
    },
  },
]

describe.each(targets)(
  'components whose library export a prop names ($target)',
  ({ vue, file, options, compile }) => {
    async function generate(children: unknown[], input?: Options) {
      const { files, warnings } = await generateProject(
        schemaOf(children, input),
        { ...options, packages },
      )
      await compile(files[file])
      return {
        page: files[file],
        warnings,
        pkg: JSON.parse(files['package.json']),
      }
    }

    it('imports the named export and drops the prop', async () => {
      const { page, warnings, pkg } = await generate([
        glyph('Star', {}, { spin: true, size: 'big', style: { color: 'red' } }),
      ])
      expect(warnings).toEqual([])
      expect(page).toContain("import { Star } from '@scope/glyphs'")
      expect(page).toContain(
        vue
          ? `<Star :spin="true" size="big" :style="{ color: 'red' }" />`.replace(
              /'/g,
              page.includes('&quot;red&quot;') ? '&quot;' : "'",
            )
          : '<Star spin={true} size="big" style={{ color: "red" }} />',
      )
      expect(page).not.toContain('name=')
      expect(page).not.toContain('Glyph')
      expect(pkg.dependencies['@scope/glyphs']).toBe('2.0.0')
      expect(pkg.dependencies).not.toHaveProperty('ui')
    })

    it('keeps events, conditions and loops', async () => {
      const { page, warnings } = await generate([
        glyph(
          'Star',
          { condition: expr('this.state.on') },
          { onClick: { type: 'JSFunction', value: 'function () { go(1) }' } },
        ),
        glyph('Sun', { loop: [1, 2] }),
      ])
      expect(warnings).toEqual([])
      expect(page).toContain("import { Star, Sun } from '@scope/glyphs'")
      expect(page).toContain('go(1)')
      if (vue) {
        expect(page).toMatch(/<Star v-if="state\.on" @click="/)
        expect(page).toMatch(/<Sun v-for="\(item, index\) in /)
      } else {
        expect(page).toMatch(/&& <Star onClick=/)
        expect(page).toMatch(/\.map\(\(item, index\) => <Sun key=\{index\} \/>/)
      }
    })

    it('imports an export once, wherever it is used', async () => {
      const { page, warnings } = await generate([
        glyph('Star'),
        {
          componentName: 'XButton',
          props: { icon: slot(glyph('Star')) },
          children: [glyph('Sun')],
        },
        {
          componentName: 'div',
          loop: [1],
          children: [glyph('Star')],
        },
      ])
      expect(warnings).toEqual([])
      expect(page.match(/from '@scope\/glyphs'/g)).toHaveLength(1)
      expect(page).toContain("import { Star, Sun } from '@scope/glyphs'")
      expect(page.match(/<Star\b/g)).toHaveLength(3)
      if (!vue) expect(page).toContain('icon={<Star />}')
    })

    it('finds the component through the componentsMap', async () => {
      const { page, warnings } = await generate([glyph('Star')], {
        componentsMap: [
          {
            componentName: 'Glyph',
            package: 'materials',
            exportName: 'Glyph',
            destructuring: true,
          },
        ],
      })
      expect(warnings).toEqual([])
      expect(page).toContain("import { Star } from '@scope/glyphs'")
    })

    it.each([
      ['an unknown name', 'Nope', /"Nope".*@scope\/glyphs/],
      ['an inherited property name', 'constructor', /"constructor"/],
      ['no name', undefined, /Glyph.*"name"/],
      ['an empty name', '', /Glyph.*"name"/],
      ['a variable', expr('this.state.name'), /Glyph.*"name"/],
    ])('warns about %s and generates the rest', async (_, name, warning) => {
      const { page, warnings, pkg } = await generate([
        { componentName: 'XButton', props: { icon: slot(glyph(name)) } },
        glyph(name),
        { componentName: 'span', children: 'rest' },
      ])
      // once for the file
      expect(warnings).toHaveLength(1)
      expect(warnings[0]).toMatch(warning)
      expect(page).toContain('rest')
      expect(page).toContain("import { XButton } from 'ui'")
      expect(page).not.toContain('glyphs')
      expect(page).not.toContain('<Glyph')
      expect(pkg.dependencies).not.toHaveProperty('@scope/glyphs')
    })

    it('does not warn about a node that never renders', async () => {
      const { warnings } = await generate([glyph('Nope', { condition: false })])
      expect(warnings).toEqual([])
    })

    it('aliases a name another component of the materials has', async () => {
      const { page, warnings } = await generate([
        { componentName: 'Moon' },
        glyph('Moon'),
      ])
      expect(warnings).toEqual([])
      expect(page).toContain("import { Moon } from 'ui'")
      expect(page).toContain("import { Moon as LcMoon } from '@scope/glyphs'")
      expect(page).toContain('<Moon />')
      expect(page).toContain('<LcMoon />')
    })

    it('aliases a name a low-code component has', async () => {
      const { page, warnings } = await generate(
        [{ componentName: 'star' }, glyph('Star')],
        {
          blocks: [
            { componentName: 'Component', fileName: 'star', children: [] },
          ],
        },
      )
      expect(warnings).toEqual([])
      expect(page).toMatch(/import Star from '\.\.\/components\/star\./)
      expect(page).toContain("import { Star as LcStar } from '@scope/glyphs'")
      expect(page).toContain('<Star />')
      expect(page).toContain('<LcStar />')
    })

    it('aliases a name the source code of the page has', async () => {
      const originCode = vue
        ? "import { Star } from 'elsewhere'\nexport default { setup() { Star(); return {} } }"
        : "import { Star } from 'elsewhere';\nexport default function Page(props) {\n  Star();\n}"
      const { page, warnings } = await generate([glyph('Star')], {
        root: { meta: { originCode } },
      })
      expect(warnings).toEqual([])
      expect(page).toContain("import { Star as LcStar } from '@scope/glyphs'")
      expect(page).toContain('<LcStar />')
    })

    it('aliases a name a method of the page has', async () => {
      const { page } = await generate([glyph('Star')], {
        root: {
          methods: { Star: { type: 'JSFunction', value: 'function () {}' } },
        },
      })
      expect(page).toContain('<LcStar />')
    })

    it('aliases a name the generated code uses', async () => {
      const { page } = await generate([
        glyph('Fragment'),
        {
          componentName: 'Fragment',
          loop: [1],
          children: [{ componentName: 'span', children: 'x' }],
        },
      ])
      expect(page).toContain(
        "import { Fragment as LcFragment } from '@scope/glyphs'",
      )
      expect(page).toContain('<LcFragment />')
    })

    if (!vue)
      it('does not name the page function like the export', async () => {
        const { files } = await generateProject(
          schemaOf([glyph('Star')], { root: { fileName: 'star' } }),
          { ...options, packages },
        )
        const page = files['src/pages/star.jsx']
        await compile(page)
        expect(page).toContain("import { Star } from '@scope/glyphs'")
        expect(page).toContain('export default function StarPage(')
      })
  },
)
