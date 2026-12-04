import { CloseOutlined } from '@ant-design/icons'
import type { IEventBus } from '@cdlab996/lowcode-editor-core'
import { createModuleEventBus } from '@cdlab996/lowcode-editor-core'
import { uniqueId } from '@cdlab996/lowcode-utils'
import { Button, ConfigProvider, Flex, Popover } from 'antd'
import type { ReactNode } from 'react'
import { Component, createContext, PureComponent } from 'react'
import './style.css'

export interface PopupExtProps {
  width?: number
  trigger?: ReactNode
  canCloseByOutSideClick?: boolean
  className?: string
}

interface PopupProps extends PopupExtProps {
  content?: ReactNode
  title?: ReactNode
  actionKey?: string
}

export const PopupContext = createContext<PopupPipe>({} as any)

export class PopupPipe {
  private emitter: IEventBus = createModuleEventBus('PopupPipe')

  private currentId?: string

  create(props?: PopupExtProps): {
    send: (content: ReactNode, title: ReactNode) => void
    show: (target: Element) => void
  } {
    let sendContent: ReactNode = null
    let sendTitle: ReactNode = null
    const id = uniqueId('popup')
    return {
      send: (content: ReactNode, title: ReactNode) => {
        sendContent = content
        sendTitle = title
        if (this.currentId === id) {
          this.popup({
            ...props,
            content,
            title,
          })
        }
      },
      show: (target: Element, actionKey?: string) => {
        this.currentId = id
        this.popup(
          {
            ...props,
            actionKey,
            content: sendContent,
            title: sendTitle,
          },
          target,
        )
      },
    }
  }

  private popup(props: PopupProps, target?: Element) {
    Promise.resolve().then(() => {
      this.emitter.emit('popupchange', props, target)
    })
  }

  onPopupChange(fn: (props: PopupProps, target?: Element) => void): () => void {
    this.emitter.on('popupchange', fn)
    return () => {
      this.emitter.removeListener('popupchange', fn)
    }
  }

  purge() {
    this.emitter.removeAllListeners()
  }
}

export default class PopupService extends Component<{
  children?: ReactNode
  popupPipe?: PopupPipe
  actionKey?: string
  safeId?: string
  popupContainer?: string
}> {
  private popupPipe = this.props.popupPipe || new PopupPipe()

  componentWillUnmount() {
    this.popupPipe.purge()
  }

  render() {
    const { children, actionKey, safeId, popupContainer } = this.props
    return (
      <PopupContext.Provider value={this.popupPipe}>
        {children}
        <PopupContent
          key={`pop${actionKey}`}
          safeId={safeId}
          popupContainer={popupContainer}
        />
      </PopupContext.Provider>
    )
  }
}

interface StateType extends PopupProps {
  visible?: boolean
  /** Where the popup points: the left edge of the settings area at the target. */
  pos?: { top: number; left: number; height: number }
}
export class PopupContent extends PureComponent<{
  safeId?: string
  popupContainer?: string
}> {
  static contextType = PopupContext

  popupContainerId = uniqueId('popupContainer')

  state: StateType = {
    visible: false,
  }

  private dispose = (this.context as PopupPipe).onPopupChange(
    (props, target) => {
      const state: StateType = {
        ...props,
        visible: true,
      }
      if (target) {
        const rect = target.getBoundingClientRect()
        // The popup opens beside the settings pane, next to its field
        const area = target.closest('.lc-right-area')?.getBoundingClientRect()
        state.pos = {
          top: rect.top,
          left: area?.left ?? rect.left,
          height: rect.height,
        }
      }
      this.setState(state)
    },
  )

  componentWillUnmount() {
    this.dispose()
  }

  onClose = () => {
    this.setState({
      visible: false,
    })
  }

  render() {
    const {
      content,
      visible,
      title,
      actionKey,
      pos,
      width = 360,
      canCloseByOutSideClick = true,
    } = this.state
    if (!visible) {
      return null
    }

    // The click that opens the popup is not an outside click
    let avoidLaterHidden = true
    setTimeout(() => {
      avoidLaterHidden = false
    }, 10)

    const id = uniqueId('ball')
    const container = () =>
      (this.props.popupContainer &&
        document.getElementById(this.props.popupContainer)) ||
      document.body

    return (
      <Popover
        open={visible}
        trigger="click"
        placement="leftTop"
        arrow={false}
        getPopupContainer={container}
        classNames={{ root: 'lc-ballon-popover' }}
        styles={{ container: { width } }}
        title={
          <Flex justify="space-between" align="center">
            {title}
            <Button
              type="text"
              size="small"
              icon={<CloseOutlined />}
              onClick={this.onClose}
            />
          </Flex>
        }
        onOpenChange={(open) => {
          if (!open && canCloseByOutSideClick && !avoidLaterHidden) {
            this.onClose()
          }
        }}
        content={
          <div className="lc-ballon" id={this.props.safeId}>
            <div className="lc-ballon-content">
              <PopupService
                actionKey={actionKey}
                safeId={id}
                popupContainer={this.popupContainerId}
              >
                <ConfigProvider
                  getPopupContainer={() =>
                    document.getElementById(this.popupContainerId) ??
                    document.body
                  }
                >
                  {content}
                </ConfigProvider>
              </PopupService>
            </div>
            <div id={this.popupContainerId} />
            <div id="engine-variable-setter-dialog" />
            <div id="engine-popup-container" />
          </div>
        }
      >
        <div
          className="lc-popup-placeholder"
          style={{ top: pos?.top, left: pos?.left, height: pos?.height }}
        />
      </Popover>
    )
  }
}
