import { AppstoreOutlined } from '@ant-design/icons'
import { Card, Typography } from 'antd'
import React from 'react'
import type {
  SnippetMeta,
  StandardComponentMeta,
  Text,
} from '../../utils/transform'

interface Props {
  data: StandardComponentMeta
  t: (input: Text) => string
}

interface State {
  icon: string | React.ReactNode
  snippet?: SnippetMeta
}

export default class Component extends React.Component<Props, State> {
  static getDerivedStateFromProps(props) {
    const { data } = props
    const { icon, snippets = [] } = data
    const snippet = snippets[0]
    const screenshot = snippet?.screenshot ?? icon

    return {
      icon: screenshot,
      snippet,
    }
  }

  state: State = {
    icon: '',
  }

  t: (s) => string

  constructor(props) {
    super(props)
    this.t = props.t
  }

  renderIcon() {
    const { icon } = this.state

    if (!icon) {
      return <AppstoreOutlined style={{ fontSize: 24 }} />
    }

    if (typeof icon === 'string') {
      return <img className="tw:w-full" src={icon} alt="" />
    }

    if (typeof icon === 'function') {
      const X = icon as any
      return <X />
    }

    return icon
  }

  render() {
    const { data } = this.props
    const { title } = data
    const { snippet } = this.state

    return (
      <Card.Grid
        className="snippet"
        style={{ width: '33.33%', height: 114, padding: 14 }}
        data-id={snippet?.id}
        title={this.t(title)}
      >
        <div className="tw:flex tw:h-full tw:flex-col tw:items-center tw:justify-between">
          <div className="tw:flex tw:size-14 tw:items-center tw:justify-center">
            {this.renderIcon()}
          </div>
          <Typography.Text ellipsis className="tw:w-full tw:text-center">
            {this.t(title)}
          </Typography.Text>
        </div>
      </Card.Grid>
    )
  }
}
