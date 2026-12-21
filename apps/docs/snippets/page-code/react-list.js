import { useState } from 'react'

export default function Page(props) {
  const [state, setState] = useState({
    articles: [
      { id: 1, title: '低代码引擎是什么' },
      { id: 2, title: '怎样写一个插件' },
      { id: 3, title: '怎样接入自己的组件' },
    ],
  })

  // params 是绑定事件时填的扩展参数
  function openDetail(event, params) {
    const query = new URLSearchParams({ id: params.id })
    if (window.location.pathname.endsWith('/preview.html')) {
      // 设计器的预览页用 ?page= 选择页面
      query.set('page', '/detail')
      window.location.search = query
    } else {
      // 出码后的项目用 hash 路由
      window.location.hash = `/detail?${query}`
    }
  }
}
