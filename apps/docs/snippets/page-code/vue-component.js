import { computed, defineComponent } from 'vue'

export default defineComponent({
  props: ['name', 'level'],
  setup(props) {
    const label = computed(() => `${props.name}（${props.level} 级）`)

    return { label }
  },
})
