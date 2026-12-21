import { usePage } from 'lowcode'
import { useState } from 'react'

export default function Page(props) {
  const [state, setState] = useState({
    open: false,
    users: [{ id: 1, name: '张伟', email: 'zhangwei@example.com' }],
  })
  const { $ } = usePage()

  function openDialog() {
    setState({ open: true })
  }

  function closeDialog() {
    setState({ open: false })
  }

  // 点“确定”：让表单自己校验，通过后它会触发 onFinish
  function submit() {
    $('userForm').submit()
  }

  function onFinish(values) {
    const id = Math.max(0, ...state.users.map((user) => user.id)) + 1
    setState({ open: false, users: [...state.users, { id, ...values }] })
    $('userForm').resetFields()
  }
}
