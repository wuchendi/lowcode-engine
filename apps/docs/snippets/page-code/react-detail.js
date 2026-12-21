import { useEffect, useState } from 'react'

export default function Page(props) {
  const [state, setState] = useState({
    id: '',
  })

  useEffect(() => {
    // 预览时参数在 ?id=，出码后在 #/detail?id=
    const query = window.location.hash.split('?')[1] || window.location.search
    setState({ id: new URLSearchParams(query).get('id') || '' })
  }, [])

  function back() {
    window.history.back()
  }
}
