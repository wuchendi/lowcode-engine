// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest'
import { getFramework } from '../src/frameworks'

// The editor's declarations: a virtual module of the build
vi.mock('../src/components/JsEditor/types', () => ({}))

const vue = getFramework('vue3')
const read = (code: string) => vue.transform('page', code, vue.globals)
const fn = (value: string) => ({ type: 'JSFunction', value })

const page = `import { computed, defineComponent, onMounted, reactive, ref, watch as follow } from 'vue';
import { usePage } from 'lowcode';

export default defineComponent({
  props: ['title'],
  setup(props) {
    const form = reactive({ name: '', tags: [] });
    const count = ref(0);
    const double = computed(() => count.value * 2);
    const { utils, i18n: t } = usePage();
    follow(count, (value) => utils.log(value), { immediate: true });
    follow(form, () => save());
    follow(() => form.name, (name) => utils.log(name));
    function increase(step) {
      count.value += step;
      form.name = props.title + double.value + t('x');
    }
    const save = async () => {
      await utils.post(form);
    };
    onMounted(() => {
      increase(1);
    });
    return { form, count, double, increase };
  },
});
`

describe('the Vue source', () => {
  it('is read into the schema', () => {
    const result = read(page)
    expect(result.state).toEqual({ form: { name: '', tags: [] }, count: 0 })
    expect(result.computed).toEqual({
      double: fn('function () { return this.state.count * 2 }'),
    })
    expect(result.methods).toEqual({
      increase: fn(`function increase(step) {
      this.state.count += step;
      this.state.form.name = this.props.title + this.double + this.i18n('x');
    }`),
      save: fn(`async function () {
      await this.utils.post(this.state.form);
    }`),
    })
    expect(result.watch).toEqual([
      {
        source: fn('function () { return this.state.count }'),
        handler: fn('function (value) { return this.utils.log(value) }'),
        immediate: true,
      },
      {
        source: fn('function () { return this.state.form }'),
        handler: fn('function () { return this.save() }'),
        deep: true,
      },
      {
        source: fn('function () { return this.state.form.name }'),
        handler: fn('function (name) { return this.utils.log(name) }'),
      },
    ])
    expect(result.lifeCycles).toEqual({
      componentDidMount: fn(`function () {
      this.increase(1);
    }`),
    })
    expect(result.meta).toEqual({ props: ['title'] })
  })

  it.each([
    [
      'the Options API',
      'export default { data: () => ({}), setup() {} }',
      /Options API/,
    ],
    [
      'a ref read without .value',
      "import { ref } from 'vue'\nexport default { setup() { const a = ref(1); function f() { return a } } }",
      /Read `a.value` \(line 2\)/,
    ],
    [
      'another statement',
      'export default { setup() { console.log(1) } }',
      /Only ref, reactive/,
    ],
    [
      'a function of vue it does not read',
      "import { provide } from 'vue'\nexport default { setup() {} }",
      /`provide` of 'vue' is not supported/,
    ],
    [
      'a function not imported',
      'export default { setup() { const a = ref(1) } }',
      /Import `ref` from 'vue'/,
    ],
    ['no setup()', 'export default {}', /needs a `setup\(\)`/],
  ])('reports %s', (_name, code, message) => {
    expect(() => read(code)).toThrow(message)
  })

  it('reads back the code it writes', () => {
    const schema = {
      componentName: 'Page',
      state: { count: 1, form: { name: '' } },
      computed: { double: fn('function () { return this.state.count * 2 }') },
      watch: [
        {
          source: fn('function () { return this.state.count }'),
          handler: fn('function (value) { this.utils.log(value) }'),
          deep: true,
        },
      ],
      methods: {
        add: fn('function add(step) { this.state.count += step }'),
      },
      lifeCycles: { componentDidMount: fn('function () { this.add(1) }') },
      meta: { props: ['title'] },
    }
    const result = read(vue.initialCode(schema as never))
    expect(result.state).toEqual(schema.state)
    expect(result.computed).toEqual(schema.computed)
    expect(result.watch).toEqual([
      {
        source: fn('function () { return this.state.count }'),
        handler: fn('function (value) { this.utils.log(value) }'),
        deep: true,
      },
    ])
    expect(result.methods).toEqual(schema.methods)
    expect(result.lifeCycles).toEqual(schema.lifeCycles)
    expect(result.meta).toEqual(schema.meta)
  })

  it('adds an event handler before the return', () => {
    const code = vue.insertFunction(
      "import { ref } from 'vue'\nexport default {\n  setup() {\n    const a = ref(1);\n    return { a };\n  },\n}",
      { functionName: 'onClick', template: 'onClick(event) {\n  a.value++\n}' },
    )
    expect(code).toBe(
      "import { ref } from 'vue'\nexport default {\n  setup() {\n    const a = ref(1);\n\n    function onClick(event) {\n      a.value++\n    }\n    return { a, onClick };\n  },\n}",
    )
    expect(read(code).methods.onClick).toEqual(
      fn('function onClick(event) {\n      this.state.a++\n    }'),
    )
  })
})
