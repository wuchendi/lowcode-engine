import { Button } from 'antd'
import React from 'react'
import { intl } from '../../locale'

export interface ErrorTipProps {
  onClick: () => void
  isDisabled?: boolean
}

export const SaveIcon: React.FC<ErrorTipProps> = ({ isDisabled, onClick }) => {
  return (
    <div className="plugin-code-editor-save-icon">
      <Button
        type="primary"
        size="small"
        onClick={onClick}
        disabled={isDisabled}
      >
        {intl('Save')}
      </Button>
    </div>
  )
}
