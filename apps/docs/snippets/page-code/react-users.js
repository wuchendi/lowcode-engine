import { usePage } from 'lowcode'
import { useState } from 'react'

export default function Page(props) {
  const [state, setState] = useState({
    keyword: '',
  })
  const { dataSourceMap } = usePage()

  // 输入框变化时记下关键字
  function onKeywordChange(event) {
    setState({ keyword: event.target.value })
  }

  // 表格显示的行：接口返回的用户，按姓名过滤
  function visibleUsers() {
    const keyword = state.keyword.trim().toLowerCase()
    const users = state.users || []
    return users.filter((user) => user.name.toLowerCase().includes(keyword))
  }

  function refresh() {
    dataSourceMap.users.load()
  }
}
