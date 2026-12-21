import { usePage } from 'lowcode'
import { useState } from 'react'

export default function Page(props) {
  const [state, setState] = useState({ keyword: '' })
  const { dataSourceMap } = usePage()

  async function search() {
    await dataSourceMap.users.load({ keyword: state.keyword })
  }
}
