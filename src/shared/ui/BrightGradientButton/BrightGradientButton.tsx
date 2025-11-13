import React from 'react'
import s from './BrightGradientButton.module.scss'

interface Props {
  children: React.ReactNode
  onClick?: () => void
  className?: string
}

function BrightGradientButton({children, onClick, className = '', ...rest}: Props) {
  return (
    <button
      type="button"
      className={`${s.btn} ${className}`.trim()}
      onClick={onClick}
      {...rest}
    >
      <span className={s.content}>{children}</span>
    </button>
  )
}

export default BrightGradientButton