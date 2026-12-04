import type { FrameworkName } from '@cdlab996/lowcode-plugin-code-editor'
import { getFramework } from '@cdlab996/lowcode-plugin-code-editor'
import type {
  IPublicTypeNodeSchema,
  IPublicTypeRootSchema,
} from '@cdlab996/lowcode-types'
import type { Runtime } from './runtime'

/** The sample's components in each runtime's materials (Vue 2.7: native text tags). */
const COMPONENTS: Record<
  Runtime,
  Record<
    'Title' | 'Paragraph' | 'Button' | 'Card' | 'Space' | 'Divider',
    string
  >
> = {
  react: {
    Title: 'Typography.Title',
    Paragraph: 'Typography.Paragraph',
    Button: 'Button',
    Card: 'Card',
    Space: 'Space',
    Divider: 'Divider',
  },
  vue3: {
    Title: 'ATypographyTitle',
    Paragraph: 'ATypographyParagraph',
    Button: 'AButton',
    Card: 'ACard',
    Space: 'ASpace',
    Divider: 'ADivider',
  },
  vue2: {
    Title: 'h3',
    Paragraph: 'p',
    Button: 'AButton',
    Card: 'ACard',
    Space: 'ASpace',
    Divider: 'ADivider',
  },
}

const FRAMEWORK_NAMES: Record<Runtime, string> = {
  react: 'React',
  vue3: 'Vue 3',
  vue2: 'Vue 2.7',
}

/** The welcome page's code, written in the runtime's own framework. */
const SOURCES: Record<'react' | 'vue', string> = {
  react: `import { useState } from 'react';

export default function Page(props) {
  const [state, setState] = useState({
    count: 0,
  });

  function increase() {
    setState({ count: state.count + 1 });
  }

  function reset() {
    setState({ count: 0 });
  }
}
`,
  vue: `import { defineComponent, ref } from 'vue';

export default defineComponent({
  setup() {
    const count = ref(0);

    function increase() {
      count.value += 1;
    }

    function reset() {
      count.value = 0;
    }

    return { count, increase, reset };
  },
});
`,
}

const expression = (value: string) => ({ type: 'JSExpression', value })
const method = (name: string) => ({
  type: 'JSFunction',
  value: `function () {\n  this.${name}();\n}`,
})

function node(
  id: string,
  componentName: string,
  props: Record<string, unknown>,
  children?: IPublicTypeNodeSchema[],
): IPublicTypeNodeSchema {
  return {
    componentName,
    id,
    props: props as IPublicTypeNodeSchema['props'],
    ...(children ? { children } : {}),
  }
}

/**
 * The sample project, the same in every runtime: a welcome page whose code
 * is a React function component or a Vue `defineComponent` with `setup`,
 * and `/about` with project messages. Texts come from the project messages
 * through `this.i18n` (the Vue renderer renders no i18n value given as
 * `children`).
 */
export function sampleRoots(runtime: Runtime): IPublicTypeRootSchema[] {
  const c = COMPONENTS[runtime]
  const native = runtime === 'vue2'
  // a native heading: the canvas resets its size, so it carries its own
  const titleProps = native
    ? { style: { fontSize: '24px', fontWeight: 600, margin: '0 0 12px' } }
    : { level: 2 }
  const i18n = (key: string, values = '') =>
    expression(`this.i18n('${key}'${values ? `, ${values}` : ''})`)
  // a React page keeps its state in `this.state`, a Vue page on the instance
  const count = runtime === 'react' ? 'this.state.count' : 'this.count'

  const welcome: IPublicTypeRootSchema = {
    componentName: 'Page',
    id: 'node_page',
    fileName: '/',
    props: { style: { padding: '24px' } },
    children: [
      node('node_title', c.Title, {
        ...titleProps,
        children: i18n('welcome.title'),
      }),
      node('node_intro', c.Paragraph, {
        children: i18n(
          'welcome.intro',
          `{ framework: '${FRAMEWORK_NAMES[runtime]}' }`,
        ),
      }),
      node('node_divider', c.Divider, {}),
      node('node_card', c.Card, { title: i18n('welcome.counter') }, [
        node('node_count', c.Paragraph, {
          children: i18n('welcome.count', `{ count: ${count} }`),
        }),
        node('node_actions', c.Space, {}, [
          node('node_button', c.Button, {
            type: 'primary',
            children: i18n('welcome.increase'),
            onClick: method('increase'),
          }),
          node('node_reset', c.Button, {
            children: i18n('welcome.reset'),
            onClick: method('reset'),
          }),
        ]),
      ]),
    ],
  }
  const framework: FrameworkName = runtime
  const code = SOURCES[runtime === 'react' ? 'react' : 'vue']
  const { globals, transform } = getFramework(framework)
  const source = transform(welcome.id!, code, globals)
  Object.assign(welcome, {
    state: source.state,
    methods: source.methods,
    lifeCycles: source.lifeCycles,
    meta: { ...source.meta, originCode: code },
  })

  const about: IPublicTypeRootSchema = {
    componentName: 'Page',
    id: 'node_about',
    fileName: '/about',
    props: { style: { padding: '24px' } },
    children: [
      node('node_about_title', c.Title, {
        ...titleProps,
        children: i18n('about.title'),
      }),
      node('node_about_text', c.Paragraph, { children: i18n('about.text') }),
    ],
  }
  return [welcome, about]
}
