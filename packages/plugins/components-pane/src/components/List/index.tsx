import classNames from 'classnames'
import cls from 'classnames/bind'
import React from 'react'
import style from './index.module.scss'

const cx = cls.bind(style)

interface Props {
  className?: string
}

export default class List extends React.Component<Props> {
  render() {
    const { className } = this.props
    return (
      <div className={classNames(className, cx('cards'))}>
        {this.props.children}
      </div>
    )
  }
}
