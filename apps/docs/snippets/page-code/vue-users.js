import { usePage } from 'lowcode'
import { defineComponent, ref } from 'vue'

export default defineComponent({
  setup() {
    const keyword = ref('')
    const { state, dataSourceMap } = usePage()

    // 表格显示的行：接口返回的用户，按姓名过滤
    function visibleUsers() {
      const text = keyword.value.trim().toLowerCase()
      const users = state.users || []
      return users.filter((user) => user.name.toLowerCase().includes(text))
    }

    function refresh() {
      dataSourceMap.users.load()
    }

    return { keyword, visibleUsers, refresh }
  },
})
