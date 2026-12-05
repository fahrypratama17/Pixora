import { ReactNode } from 'react'

export interface SettingProps {
  label: string
  hint?: string
  children: ReactNode
}

export interface FormatOption<T extends string> {
  value: T
  label: string
  detail?: string
}

export interface FormatProps<T extends string> {
  value: T
  options: readonly FormatOption<T>[]
  onChange: (value: T) => void
}

export interface QualitySliderProps {
  value: number
  onChange: (value: number) => void
  disabled?: boolean
  label?: string
}
