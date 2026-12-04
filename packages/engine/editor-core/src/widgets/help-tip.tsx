import type {
  IPublicTypeHelpTipConfig,
  IPublicTypeTipConfig,
} from '@cdlab996/lowcode-types'
import { Tooltip } from 'antd'
import { intl } from '../intl'
import type { IPublicTypeIconConfig } from '@cdlab996/lowcode-types'
import { QuestionCircleOutlined } from '@ant-design/icons'

/** Font sizes of the named icon sizes. */
const SIZES: Record<string, number> = { xxs: 8, xs: 12, small: 16, medium: 20 }

export function HelpTip({
  help,
  direction = 'top',
  size = 'small',
}: {
  help: IPublicTypeHelpTipConfig
  direction?: IPublicTypeTipConfig['direction']
  size?: IPublicTypeIconConfig['size']
}) {
  const style = { fontSize: typeof size === 'number' ? size : SIZES[size] }
  const icon = <QuestionCircleOutlined className="lc-help-tip" style={style} />
  if (typeof help === 'string') {
    return (
      <Tooltip title={help} placement={direction}>
        {icon}
      </Tooltip>
    )
  }
  return (
    <Tooltip title={intl(help.content as never)} placement={direction}>
      {help.url ? (
        <a href={help.url} target="_blank" rel="noopener noreferrer">
          {icon}
        </a>
      ) : (
        icon
      )}
    </Tooltip>
  )
}
