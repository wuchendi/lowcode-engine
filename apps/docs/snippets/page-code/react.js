import { usePage } from 'lowcode'
import { useEffect, useState } from 'react'

export default function Page(props) {
  const [state, setState] = useState({ count: 0, list: [] })
  const { utils } = usePage()

  useEffect(() => {
    utils.track('home')
    return () => utils.track('leave')
  }, [])

  function add() {
    setState({ count: state.count + 1 })
  }
}
