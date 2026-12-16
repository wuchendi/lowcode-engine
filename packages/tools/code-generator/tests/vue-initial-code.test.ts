import { describe, expect, it } from 'vitest'
import { vueInitialCode } from '../src/source'

const fn = (value: string) => ({ type: 'JSFunction' as const, value })

describe('vueInitialCode', () => {
  it('writes setup() from the schema', () => {
    const code = vueInitialCode({
      state: { count: 1, form: { name: '' } },
      computed: { double: fn('function () { return this.state.count * 2 }') },
      watch: [
        {
          source: fn('function () { return this.state.count }'),
          handler: fn('function (value) { this.utils.log(value) }'),
          immediate: true,
        },
      ],
      methods: {
        add: fn(
          'function add(step) { this.state.count += step; this.state.form.name = this.double + this.props.title }',
        ),
      },
      lifeCycles: {
        componentDidMount: fn('function () {\n  this.add(1)\n}'),
      },
      meta: { props: ['title'] },
    })
    expect(
      code,
    ).toBe(`import { computed, defineComponent, onMounted, reactive, ref, watch } from 'vue';
import { usePage } from 'lowcode';

export default defineComponent({
  props: ['title'],
  setup(props) {
    const { utils } = usePage();

    const count = ref(1);
    const form = reactive({ name: "" });

    const double = computed(() => { return count.value * 2 });

    watch(() => { return count.value }, (value) => { utils.log(value) }, { immediate: true });

    function add(step) { count.value += step; form.name = double.value + props.title }

    onMounted(() => {
      add(1)
    });

    return { count, form, double, add };
  },
});
`)
  })

  it('takes the other members of the scope from usePage()', () => {
    const code = vueInitialCode({
      methods: {
        load: fn(
          'function () { this.setState({ a: 1 }); this.state.x = this.$("x") }',
        ),
      },
    })
    expect(code).toContain('const { $, setState, state } = usePage();')
    expect(code).toContain('setup() {')
  })

  it('renames the variables of a function that hide a name of setup()', () => {
    const code = vueInitialCode({
      state: { count: 1, value: '', form: {} },
      computed: { double: fn('function () { return this.state.count * 2 }') },
      methods: {
        add: fn(
          'function () { const count = this.state.count + 1; this.setState({ count }) }',
        ),
        set: fn('function (value) { this.state.value = value }'),
        read: fn(
          'function ({ double = 1, ...rest }) { const o = { double: rest.double }; return [1].map((form) => form + double + this.double + this.state.form.a) }',
        ),
        free: fn('function (count) { const _count = count; return _count }'),
        both: fn(
          'function (count) { const _count = count; this.state.count = _count }',
        ),
        utils: fn(
          'function () { const { i18n } = this.utils; this.i18n(i18n) }',
        ),
      },
    })
    expect(code).toContain(
      'const _count = count.value + 1; setState({ count: _count })',
    )
    expect(code).toContain('function set(_value) { value.value = _value }')
    expect(code).toContain(
      'function read({ double: _double = 1, ...rest }) { const o = { double: rest.double }; return [1].map((_form) => _form + _double + double.value + form.a) }',
    )
    expect(code).toContain(
      'function free(count) { const _count = count; return _count }',
    )
    expect(code).toContain(
      'function both(__count) { const _count = __count; count.value = _count }',
    )
    expect(code).toContain('const { i18n: _i18n } = utils; i18n(_i18n)')
  })

  it('writes the constructor as onBeforeMount', () => {
    const code = vueInitialCode({
      state: { n: 1 },
      lifeCycles: { constructor: fn('function () { this.state.n = 2 }') },
    } as never)
    expect(code).toContain(
      "import { defineComponent, onBeforeMount, ref } from 'vue';",
    )
    expect(code).toContain('onBeforeMount(() => { n.value = 2 });')
  })
})
