type ResizeUnit = 'pixels' | 'percent'

export interface ResizerState {
  unit: ResizeUnit
  width: number
  height: number
  keepAspectRatio: boolean

  setUnit: (unit: ResizeUnit) => void
  setWidth: (width: number) => void
  setHeight: (height: number) => void
  setKeepAspectRatio: (locked: boolean) => void
}
