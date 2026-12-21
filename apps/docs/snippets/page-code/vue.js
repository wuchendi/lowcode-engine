import { usePage } from 'lowcode'
import { computed, defineComponent, onMounted, ref, watch } from 'vue'

export default defineComponent({
  setup() {
    const { i18n, utils } = usePage()
    const count = ref(0)
    const double = computed(() => count.value * 2)

    watch(count, (value) => {
      console.log(i18n('changed'), value)
    })

    function add() {
      count.value += 1
    }

    onMounted(() => {
      utils.track('home')
    })

    return { count, double, add }
  },
})
