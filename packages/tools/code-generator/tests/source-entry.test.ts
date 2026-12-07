import { readFileSync } from 'node:fs'
import { dirname, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse } from 'acorn'
import { transformWithOxc } from 'vite'
import { describe, expect, it } from 'vitest'
import { reactInitialCode as rootInitialCode } from '../src'
import { reactInitialCode } from '../src/source'

const srcDir = resolve(dirname(fileURLToPath(import.meta.url)), '../src')

/** Runtime imports of `src/source.ts`, transitively: type-only imports are erased. */
async function runtimeGraph() {
  const modules = new Set<string>()
  const packages = new Set<string>()
  const visit = async (file: string): Promise<void> => {
    const name = relative(srcDir, file).replace(/\.ts$/, '')
    if (modules.has(name)) return
    modules.add(name)
    const { code } = await transformWithOxc(readFileSync(file, 'utf8'), file)
    const program = parse(code, { ecmaVersion: 'latest', sourceType: 'module' })
    for (const node of program.body) {
      if (
        (node.type === 'ImportDeclaration' ||
          node.type === 'ExportNamedDeclaration' ||
          node.type === 'ExportAllDeclaration') &&
        node.source
      ) {
        const source = String(node.source.value)
        if (!source.startsWith('.')) packages.add(source)
        else await visit(`${resolve(dirname(file), source)}.ts`)
      }
    }
  }
  await visit(resolve(srcDir, 'source.ts'))
  return { modules, packages }
}

describe('./source entry', () => {
  it('does not reach prettier, zip or the project generators', async () => {
    const { modules, packages } = await runtimeGraph()
    expect(modules).toContain('react/initial-code')
    for (const pkg of ['prettier', 'fflate']) {
      expect([...packages].some((p) => p.startsWith(pkg))).toBe(false)
    }
    for (const mod of [
      'format',
      'zip',
      'project',
      'react/project',
      'react/index',
      'index',
    ]) {
      expect(modules).not.toContain(mod)
    }
  })

  it('reactInitialCode matches the root export', () => {
    const schema = {
      state: { count: 1, list: { type: 'JSExpression' as const, value: '[]' } },
      methods: {
        add: {
          type: 'JSFunction' as const,
          value:
            'function add() { this.setState({ count: this.state.count + 1 }); this.utils.log() }',
        },
      },
      lifeCycles: {
        componentDidMount: {
          type: 'JSFunction' as const,
          value: 'function componentDidMount() {\n  this.add()\n}',
        },
      },
    }
    expect(reactInitialCode).not.toBeUndefined()
    expect(reactInitialCode(schema)).toBe(rootInitialCode(schema))
    expect(reactInitialCode(schema)).toContain('usePage()')
  })
})
