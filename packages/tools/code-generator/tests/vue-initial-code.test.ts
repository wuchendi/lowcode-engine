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
})
