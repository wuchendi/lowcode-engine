/**
 * Conformance of the Vue code generator: every shared fixture page is
 * written by the code generator (Vue 3), its component compiled and
 * mounted with the stub components and `src/lowcode`; the HTML must be the
 * renderer's, before and after each click.
 */
import { describe, it } from 'vitest'
import * as Vue from 'vue'
import { compileScript, compileTemplate, parse } from 'vue/compiler-sfc'
import { generateProject } from '../../../../tools/code-generator/src'
import { stubs } from '../../../core/tests/conformance/fixtures'
import { runConformance } from '../../../core/tests/conformance/run'
import { components } from './stubs'

/** Evaluates module code; its imports come from `modules`. */
function load(code: string, modules: Record<string, unknown>) {
  const imports: string[] = []
  const body = code
    .replace(
      /^import\s+\{([^}]*)\}\s+from\s+["']([^"']+)["'];?$/gm,
      (_, named: string, from: string) => {
        imports.push(
          `const {${named.replace(/ as /g, ': ')}} = __modules[${JSON.stringify(from)}];`,
        )
        return ''
      },
    )
    .replace(/^export default /m, 'const __default = ')
    .replace(/^export function /gm, 'function ')
    .replace(/^export (\{[^}]*\};?)?/gm, '')
  return new Function('__modules', `${imports.join('\n')}\n${body}`)(modules)
}

/** `src/lowcode` of a generated project with this Vue and `messages`. */
function lowcode(files: Record<string, string>, messages: unknown) {
  const strip = (code: string) =>
    code
      .replace(/^import \{[^}]*\} from '[^']*';?$/gm, '')
      .replace(/^export (\{[^}]*\};?)?/gm, '')
      .replace(/^export function /gm, 'function ')
  return new Function(
    'Vue',
    'messages',
    `const { defineComponent, onMounted, reactive, shallowReactive } = Vue
const utils = {}, constants = {}, locale = 'zh-CN'
${strip(files['src/lowcode/data-source.js'] ?? '')}
${strip(files['src/lowcode/index.js'] ?? '')}
return typeof usePage === 'function' ? { usePage, expression, LcSlots } : {}`,
  )(Vue, messages)
}

/** The stubs as a material package of the generator. */
const packages = [
  {
    package: 'stubs',
    codegen: {
      exports: Object.fromEntries(
        Object.keys(stubs).map((name) => [
          name,
          { package: 'stubs', exportName: name },
        ]),
      ),
      styles: [],
      dependencies: {},
    },
  },
]

if (Vue.version.startsWith('3')) {
  runConformance(
    'Vue 3 code generator',
    async (fixture) => {
      const { files } = await generateProject(
        {
          version: '1.0.0',
          componentsMap: [],
          componentsTree: [fixture.schema],
          i18n: fixture.messages,
        } as never,
        { framework: 'vue', vue: 3, packages },
      )
      const page = files['src/pages/page0.vue']
      const { descriptor } = parse(page, { filename: 'index.vue' })
      const script = compileScript(descriptor, { id: 'index' })
      const template = compileTemplate({
        source: descriptor.template?.content ?? '',
        filename: 'index.vue',
        id: 'index',
        compilerOptions: { bindingMetadata: script.bindings },
      })
      const component = load(
        `${script.content}\n${template.code}\n__default.render = render\nreturn __default`,
        {
          vue: Vue,
          stubs: components,
          '../lowcode': lowcode(files, fixture.messages ?? {}),
        },
      )

      const container = document.createElement('div')
      document.body.appendChild(container)
      // Vue 3 only; the types are Vue 2's in the vue2 project
      const { createApp } = Vue as unknown as {
        createApp(component: unknown): {
          mount(el: Element): void
          unmount(): void
        }
      }
      const app = createApp(component)
      app.mount(container)
      await Vue.nextTick()
      return {
        container,
        flush: async () => {
          await new Promise((resolve) => setTimeout(resolve, 0))
          await Vue.nextTick()
        },
        unmount() {
          app.unmount()
          container.remove()
        },
      }
    },
    {
      // The generated code keeps the tag of a component it has no import of
      'an unknown component': 'the component may exist in the generated app',
    },
  )
} else {
  describe.skip('Vue 3 code generator', () => {
    it('runs on Vue 3', () => {})
  })
}
