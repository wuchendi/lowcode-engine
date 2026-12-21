import { readFileSync } from 'node:fs'
import { Parser } from 'acorn'
import { strFromU8, unzipSync } from 'fflate'
import { describe, expect, it } from 'vitest'
import { compileScript, compileTemplate, parse } from 'vue/compiler-sfc'
import { generateProject, toZip } from '../src'
import { packages, project } from './fixtures'

/** Compiles a generated SFC with Vue 3's compiler; returns its errors. */
function compileErrors(file: string, source: string) {
  const { descriptor, errors } = parse(source, { filename: file })
  if (errors.length) return errors.map(String)
  const script =
    descriptor.script || descriptor.scriptSetup
      ? compileScript(descriptor, { id: file })
      : undefined
  const template = compileTemplate({
    source: descriptor.template?.content ?? '',
    filename: file,
    id: file,
    // Parses the expressions, as production builds do
    compilerOptions: {
      prefixIdentifiers: true,
      bindingMetadata: script?.bindings,
    },
  })
  return template.errors.map(String)
}

describe('generateProject (Vue 3)', async () => {
  const { files, warnings } = await generateProject(project, {
    framework: 'vue',
    vue: 3,
    packages,
  })
  const home = files['src/pages/home.vue']

  it('writes a Vite project with one file per page and block', () => {
    expect(Object.keys(files).sort()).toEqual(
      [
        'README.md',
        'index.html',
        'package.json',
        'src/App.vue',
        'src/components/card.vue',
        'src/lowcode/data-source.js',
        'src/lowcode/index.js',
        'src/lowcode/project.js',
        'src/main.js',
        'src/pages/about.vue',
        'src/pages/home.vue',
        'pnpm-workspace.yaml',
        'src/router.js',
        'vite.config.js',
      ].sort(),
    )
    const pkg = JSON.parse(files['package.json'])
    // Vue and the router at the versions the materials target
    expect(pkg.dependencies).toMatchObject({
      vant: '^4.8.10',
      vue: '3.5.48',
      'vue-router': '5.6.1',
    })
    expect(pkg.devDependencies).toHaveProperty('@vitejs/plugin-vue')
    expect(pkg).not.toHaveProperty('overrides')
    expect(files['src/main.js']).toContain("import 'vant/lib/index.css'")
    expect(files['src/App.vue']).toContain('<router-view')
    expect(files['src/router.js']).toContain("path: '/about'")
    // Material libraries may have build scripts pnpm would refuse to skip
    expect(files['pnpm-workspace.yaml']).toContain('strictDepBuilds: false')
    expect(files['vite.config.js']).not.toContain('less')
  })

  it('gives ant-design-vue 1 the moment build it can read', async () => {
    const schema = {
      ...project,
      componentsTree: [
        {
          componentName: 'Page',
          fileName: '/',
          children: [{ componentName: 'ADatePicker' }],
        },
      ],
    } as unknown as typeof project
    const config = async (vue: 2 | 3, version: string) => {
      const { files } = await generateProject(schema, {
        framework: 'vue',
        vue,
        packages: [
          {
            package: 'antd-material',
            codegen: {
              exports: {
                ADatePicker: {
                  package: 'ant-design-vue',
                  exportName: 'DatePicker',
                },
              },
              styles: [],
              dependencies: { 'ant-design-vue': version },
            },
          },
        ],
      })
      return files['vite.config.js']
    }
    const alias = "{ find: /^moment$/, replacement: 'moment/moment.js' }"
    expect(await config(2, '1.7.8')).toContain(alias)
    expect(await config(3, '4.2.6')).not.toContain('moment')
  })

  it('resolves webpack-style imports of less styles', async () => {
    const less = [
      {
        ...packages[0],
        codegen: { ...packages[0].codegen!, styles: ['vant/lib/index.less'] },
      },
    ]
    const { files } = await generateProject(project, {
      framework: 'vue',
      vue: 3,
      packages: less,
    })
    expect(JSON.parse(files['package.json']).devDependencies).toHaveProperty(
      'less',
    )
    expect(files['vite.config.js']).toContain('find: /^~(?=[@\\w])/')
    expect(files['vite.config.js']).toContain('javascriptEnabled: true')
  })

  it('renders the node tree as a template', () => {
    // The root as the renderer renders it
    expect(home).toContain('<div class="lce-page lce-home home">')
    expect(home).toMatch(
      /<VanButton[^>]*type="primary"[^>]*:round="true"[^>]*:text="state.text"/,
    )
    expect(home).toContain(
      '@click="(...args) => onClick(...args, { &quot;testKey&quot;: 123 })"',
    )
    expect(home).toContain('Click &quot;me&quot; &lt;now>')
    expect(home).toMatch(
      /<template v-for="\(row, i\) in \(Array\.isArray\(state\.list\) \? state\.list : \[\]\)" :key="i">\s*<div v-if="state\.visible">/,
    )
    expect(home).toContain('{{ row.name }}')
    expect(home).toMatch(
      /<template #title="scope">\s*<span>{{ scope.label }}<\/span>/,
    )
    expect(home).toContain("{{ i18n('hello') }}")
    expect(home).toContain('<Card />')
  })

  it('imports and registers the components and the page context', () => {
    expect(home).toContain(
      "import { Button as VanButton, Tabs as VanTabs } from 'vant'",
    )
    expect(home).toContain("import Card from '../components/card.vue'")
    expect(home).toMatch(/components: \{ VanButton, VanTabs, Card \}/)
    expect(home).toContain("import { usePage } from '../lowcode'")
    expect(home).not.toContain("from 'lowcode'")
    // One page per component: the source's usePage() is the page
    expect(home).toMatch(
      /setup\(props\) \{\n    const page = usePage\(\{ state: \['text', 'visible', 'list'\], dataSource: \[/,
    )
    expect(home).toContain('const { dataSourceMap } = page;')
    expect(home).toContain('page.bind({ text, visible, list });\n    return {')
    expect(home).toContain(
      'return { text, visible, list, onClick, state: page.state, i18n: page.i18n };',
    )
    expect(home).toContain('<style>\nbody { margin: 0; }\n</style>')
  })

  it('writes a component without source code from its schema', () => {
    const about = files['src/pages/about.vue']
    expect(about).toContain('const { utils } = page;')
    expect(about).toContain('const count = ref(1);')
    expect(about).toMatch(/function add\(\) \{\s*count\.value \+= 1/)
    expect(about).toMatch(
      /onMounted\(\(\) => \{\s*console\.log\(utils\.format\(count\.value\)\)/,
    )
    expect(about).toContain('{{ state.count }}')
    // Vue's template compiler rejects function expressions as handlers
    expect(about).toContain('@click="() => { add() }"')
  })

  it('writes the project context', () => {
    expect(files['src/lowcode/project.js']).toContain(
      'format: function (v) { return String(v) }',
    )
    expect(files['src/lowcode/project.js']).toContain('API: "/api"')
    expect(files['src/lowcode/project.js']).toContain('"hello": "你好"')
  })

  it('writes the page context as ES modules importing only vue and each other', () => {
    for (const file of Object.keys(files).filter((f) =>
      f.startsWith('src/lowcode/'),
    )) {
      const program = Parser.parse(files[file], {
        ecmaVersion: 'latest',
        sourceType: 'module',
      }) as unknown as {
        body: { type: string; source?: { value: string } | null }[]
      }
      const sources = program.body
        .filter((node) => node.source)
        .map((node) => node.source!.value)
      for (const source of sources) {
        expect(source === 'vue' || source.startsWith('./')).toBe(true)
      }
    }
    expect(files['src/lowcode/index.js']).toContain(
      "import { createDataSourceManager } from './data-source'",
    )
    // The protocol package's self-contained data source core, as built
    expect(files['src/lowcode/data-source.js']).toBe(
      readFileSync(
        new URL('../../../protocol/dist/data-source.mjs', import.meta.url),
        'utf8',
      ),
    )
  })

  it('reports what it cannot export', () => {
    expect(warnings).toEqual([
      expect.stringContaining('Mystery'),
      // The designer serves it; the generated app has to
      expect.stringContaining('"/mock/info.json"'),
    ])
  })

  it('emits single-file components Vue compiles', () => {
    for (const [file, source] of Object.entries(files)) {
      if (file.endsWith('.vue'))
        expect(compileErrors(file, source), file).toEqual([])
    }
  })
})

describe('generateProject (Vue 2.7)', async () => {
  const { files } = await generateProject(project, {
    framework: 'vue',
    vue: 2,
    packages,
  })

  it('writes a Vue 2.7 project', () => {
    const pkg = JSON.parse(files['package.json'])
    expect(pkg.dependencies.vue).toBe('2.7.16')
    expect(pkg.dependencies['vue-router']).toBe('3.6.5')
    expect(pkg.devDependencies).toHaveProperty('@vitejs/plugin-vue2')
    expect(pkg.devDependencies).toHaveProperty('esbuild')
    // npm and pnpm install the plugin with a Vite newer than it declares
    expect(pkg.overrides).toEqual({
      '@vitejs/plugin-vue2': { vite: '$vite' },
    })
    expect(files['pnpm-workspace.yaml']).toContain(
      '"@vitejs/plugin-vue2>vite": "8"',
    )
    expect(files['pnpm-workspace.yaml']).toContain('esbuild: true')
    expect(files['pnpm-workspace.yaml']).toContain('strictDepBuilds: false')
    expect(files['src/main.js']).toContain('new Vue(')
    expect(files['src/router.js']).toContain('Vue.use(Router)')
  })

  it('wraps a block in its root element', () => {
    expect(files['src/components/card.vue']).toMatch(
      /<template>\s*<div class="lce-block lce-card">\s*<span>card<\/span>\s*<\/div>/,
    )
  })
})

describe('formatting and zip', () => {
  it('formats the files with prettier', async () => {
    const { files, warnings } = await generateProject(project, {
      framework: 'vue',
      vue: 3,
      packages,
      format: true,
    })
    expect(warnings.filter((w) => w.includes('format'))).toEqual([])
    expect(files['src/main.js']).toMatch(/;\n/)
    for (const [file, source] of Object.entries(files)) {
      if (file.endsWith('.vue'))
        expect(compileErrors(file, source), file).toEqual([])
    }
  })

  it('zips the files', async () => {
    const { files } = await generateProject(project, {
      framework: 'vue',
      vue: 3,
      packages,
    })
    const zip = toZip(files)
    expect(strFromU8(unzipSync(zip)['package.json'])).toBe(
      files['package.json'],
    )
  })
})

describe('file names', () => {
  it('names files after route-like file names', async () => {
    const schema = {
      ...project,
      componentsTree: [
        { componentName: 'Page', fileName: '/', children: [] },
        { componentName: 'Page', fileName: '/user/list', children: [] },
      ],
    } as unknown as typeof project
    const { files } = await generateProject(schema, {
      framework: 'vue',
      vue: 3,
      packages,
    })
    expect(files['src/pages/index.vue']).toBeDefined()
    expect(files['src/pages/user-list.vue']).toBeDefined()
  })
})

describe('directives the designer canvas provides', () => {
  const schema = {
    ...project,
    componentsTree: [
      {
        componentName: 'Page',
        fileName: 'home',
        dataSource: {
          list: [
            {
              id: 'remote',
              type: 'fetch',
              options: { uri: 'https://example.com/a.json' },
            },
          ],
        },
        children: [
          {
            componentName: 'div',
            props: { 'v-loading': { type: 'JSExpression', value: 'true' } },
          },
        ],
      },
    ],
  } as unknown as typeof project

  it('registers v-loading from Element UI (Vue 2.7)', async () => {
    const { files, warnings } = await generateProject(schema, {
      framework: 'vue',
      vue: 2,
      packages,
    })
    expect(warnings).toEqual([])
    expect(JSON.parse(files['package.json']).dependencies).toHaveProperty(
      'element-ui',
    )
    expect(files['src/main.js']).toContain(
      "import 'element-ui/lib/theme-chalk/loading.css'",
    )
    expect(files['src/main.js']).toContain(
      "import loading from 'element-ui/lib/loading'",
    )
    expect(files['src/main.js']).toContain(
      'Vue.use((loading.default ?? loading).directive)',
    )
  })

  it('registers v-loading from Element Plus (Vue 3)', async () => {
    const { files, warnings } = await generateProject(schema, {
      framework: 'vue',
      vue: 3,
      packages,
    })
    expect(warnings).toEqual([])
    expect(JSON.parse(files['package.json']).dependencies).toHaveProperty(
      'element-plus',
    )
    expect(files['src/main.js']).toContain(
      "import 'element-plus/theme-chalk/el-loading.css'",
    )
    expect(files['src/main.js']).toContain(
      ".directive('loading', ElLoading.directive)",
    )
  })
})

describe('without componentsMap', () => {
  it('finds the components in the material manifests', async () => {
    const schema = {
      version: '1.0.0',
      componentsMap: [],
      componentsTree: [
        {
          componentName: 'Page',
          fileName: '/',
          children: [
            { componentName: 'VanButton', props: { type: 'primary' } },
          ],
        },
      ],
    } as unknown as typeof project
    const { files, warnings } = await generateProject(schema, {
      framework: 'vue',
      vue: 3,
      packages,
    })
    expect(warnings).toEqual([])
    expect(files['src/pages/index.vue']).toContain(
      "import { Button as VanButton } from 'vant'",
    )
  })
})

describe('componentsMap entries without a package', () => {
  it('keeps native tags and imports the low-code components', async () => {
    const schema = {
      version: '1.0.0',
      componentsMap: [
        { devMode: 'lowCode', componentName: 'span' },
        { devMode: 'lowCode', componentName: 'UserCard' },
      ],
      componentsTree: [
        {
          componentName: 'Page',
          fileName: '/',
          children: [{ componentName: 'UserCard', props: { name: 'vue' } }],
        },
        {
          componentName: 'Component',
          fileName: 'UserCard',
          children: [{ componentName: 'span', children: 'card' }],
        },
      ],
    } as unknown as typeof project
    const { files, warnings } = await generateProject(schema, {
      framework: 'vue',
      vue: 3,
      packages,
    })
    expect(warnings).toEqual([])
    expect(files['src/components/UserCard.vue']).toContain('<span>card</span>')
    expect(files['src/pages/index.vue']).toContain(
      "import UserCard from '../components/UserCard.vue'",
    )
  })
})

describe('sub-components in the manifests', () => {
  it('imports the library component and reads the sub-component', async () => {
    const schema = {
      version: '1.0.0',
      componentsMap: [],
      componentsTree: [
        {
          componentName: 'Page',
          fileName: '/',
          children: [
            {
              componentName: 'ASelect',
              children: [{ componentName: 'ASelectOption', children: 'a' }],
            },
          ],
        },
      ],
    } as unknown as typeof project
    const antd = [
      {
        package: '@cdlab996/lowcode-materials-antd-vue1',
        codegen: {
          exports: {
            ASelect: { package: 'ant-design-vue', exportName: 'Select' },
            ASelectOption: {
              package: 'ant-design-vue',
              exportName: 'Select',
              subName: 'Option',
            },
          },
          styles: [],
          dependencies: { 'ant-design-vue': '1.7.8' },
        },
      },
    ]
    const { files, warnings } = await generateProject(schema, {
      framework: 'vue',
      vue: 2,
      packages: antd,
    })
    expect(warnings).toEqual([])
    const page = files['src/pages/index.vue']
    expect(page).toContain("import { Select as ASelect } from 'ant-design-vue'")
    expect(page).toContain('const ASelectOption = ASelect.Option')
    expect(page).toMatch(/components: \{[^}]*ASelectOption/)
  })
})

describe('Fragment', () => {
  const schema = {
    version: '1.0.0',
    componentsMap: [{ devMode: 'lowCode', componentName: 'span' }],
    componentsTree: [
      {
        componentName: 'Page',
        fileName: '/',
        state: { list: [1, 2] },
        children: [
          {
            componentName: 'Fragment',
            children: [{ componentName: 'span', children: 'a' }],
          },
          {
            componentName: 'Fragment',
            loop: { type: 'JSExpression', value: 'this.list' },
            children: [{ componentName: 'span', children: 'b' }],
          },
        ],
      },
    ],
  } as unknown as typeof project

  it.each([2, 3] as const)(
    'renders the children inline, with <template> for a loop (Vue %i)',
    async (vue) => {
      const { files, warnings } = await generateProject(schema, {
        framework: 'vue',
        vue,
        packages,
      })
      const page = files['src/pages/index.vue']
      expect(warnings).toEqual([])
      expect(page).not.toContain('Fragment')
      expect(page).toMatch(
        vue === 3
          ? /<template v-for="\(item, index\) in [^"]+" :key="index">/
          : /<template v-for="\(item, index\) in [^"]+">/,
      )
      expect(compileErrors('src/pages/index.vue', page)).toEqual([])
    },
  )
})

describe('falsy literal loops', () => {
  const schema = {
    version: '1.0.0',
    componentsMap: [{ devMode: 'lowCode', componentName: 'span' }],
    componentsTree: [
      {
        componentName: 'Page',
        fileName: '/',
        children: [0, false, ''].map((loop) => ({
          componentName: 'span',
          loop,
          children: 'once',
        })),
      },
    ],
  } as unknown as typeof project

  it.each([{ framework: 'vue', vue: 3 }, { framework: 'react' }] as const)(
    'render the node once, without a loop ($framework)',
    async (options) => {
      const { files, warnings } = await generateProject(schema, {
        ...options,
        packages,
      })
      expect(warnings).toEqual([])
      const page = Object.entries(files).find(([path]) =>
        path.startsWith('src/pages/'),
      )![1]
      expect(page).not.toMatch(/v-for|\.map\(/)
      expect(page.match(/<span>once<\/span>/g)).toHaveLength(3)
    },
  )
})

describe('text whitespace', () => {
  const schema = {
    version: '1.0.0',
    componentsMap: [{ devMode: 'lowCode', componentName: 'span' }],
    componentsTree: [
      {
        componentName: 'Page',
        fileName: '/',
        state: { name: 'Ada' },
        children: [
          {
            componentName: 'span',
            children: [
              'Hello ',
              { type: 'JSExpression', value: 'this.name' },
              ' <and> }} ',
            ],
          },
        ],
      },
    ],
  } as unknown as typeof project

  it.each([false, true])(
    'keeps significant whitespace (formatted: %s)',
    async (format) => {
      const { files, warnings } = await generateProject(schema, {
        framework: 'vue',
        vue: 3,
        packages,
        format,
      })
      const page = files['src/pages/index.vue']
      expect(warnings).toEqual([])
      expect(page.replace(/'/g, '"')).toContain(
        '<span>{{ "Hello " }}{{ name }}{{ " \\u003cand> \\u007d\\u007d " }}</span>',
      )
      expect(compileErrors('src/pages/index.vue', page)).toEqual([])
    },
  )
})

describe('components named like reserved tags', () => {
  const schema = {
    version: '1.0.0',
    componentsMap: [],
    componentsTree: [
      {
        componentName: 'Page',
        fileName: '/',
        children: [
          { componentName: 'Text', props: { text: 'a' } },
          { componentName: 'Text', children: 'b' },
          { componentName: 'LcText' },
          { componentName: 'div' },
        ],
      },
    ],
  } as unknown as typeof project
  const lib = [
    {
      package: 'lib-materials',
      codegen: {
        exports: {
          Text: { package: 'lib', exportName: 'Text' },
          LcText: { package: 'lib', exportName: 'LcText' },
        },
        styles: [],
        dependencies: { lib: '1.0.0' },
      },
    },
  ]

  it.each([2, 3] as const)(
    'registers and uses an alias (Vue %s)',
    async (vue) => {
      const { files, warnings } = await generateProject(schema, {
        framework: 'vue',
        vue,
        packages: lib,
        format: false,
      })
      expect(warnings).toEqual([])
      const page = files['src/pages/index.vue']
      // `LcText` is another component of the file: the alias is numbered
      expect(page).toContain('<LcText2 text="a" />')
      expect(page).toContain('<LcText2>b</LcText2>')
      expect(page).toContain('<LcText />')
      expect(page).toContain('<div />')
      expect(page).not.toMatch(/<Text\b/)
      expect(page).toContain("import { Text as LcText2, LcText } from 'lib'")
      expect(page).toContain('components: { LcText2, LcText }')
      expect(compileErrors('src/pages/index.vue', page)).toEqual([])
    },
  )
})

describe('named slots next to text', () => {
  const schema = {
    version: '1.0.0',
    componentsMap: [],
    componentsTree: [
      {
        componentName: 'Page',
        fileName: '/',
        children: [
          {
            componentName: 'VanTabs',
            props: {
              title: {
                type: 'JSSlot',
                value: [{ componentName: 'span', children: 'a' }, 'b'],
              },
            },
            children: 'c',
          },
        ],
      },
    ],
  } as unknown as typeof project

  it.each([false, true])(
    'carries no whitespace around the slot text (formatted: %s)',
    async (format) => {
      const { files, warnings } = await generateProject(schema, {
        framework: 'vue',
        vue: 2,
        packages,
        format,
      })
      expect(warnings).toEqual([])
      const page = files['src/pages/index.vue']
      // prettier breaks lines inside the tags, never between text and slot
      expect(page).toContain(
        '>c<template #title><span>a</span>b</template></VanTabs',
      )
      expect(compileErrors('src/pages/index.vue', page)).toEqual([])
    },
  )
})
