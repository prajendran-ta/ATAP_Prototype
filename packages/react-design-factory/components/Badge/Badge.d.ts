import type { CSSProperties, ReactNode } from 'react'

export interface BadgeProps {
  /** `outlined` (default): coloured text and border. `solid`: filled with `color`, white text, compact pill. */
  variant?: 'outlined' | 'solid'
  label?: ReactNode
  content?: ReactNode
  color?: string
  icon?: ReactNode
  style?: CSSProperties
  className?: string
  onRemove?: () => void
  removeButtonAriaLabel?: string
  closeIcon?: ReactNode
}
