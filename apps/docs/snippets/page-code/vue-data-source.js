import { usePage } from 'lowcode'
import { defineComponent, ref } from 'vue'

export default defineComponent({
  setup() {
    const { dataSourceMap } = usePage()
    const keyword = ref('')

    async function search() {
      await dataSourceMap.users.load({ keyword: keyword.value })
    }

    return { keyword, search }
  },
})
