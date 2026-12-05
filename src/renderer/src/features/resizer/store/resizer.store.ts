import { create } from 'zustand'
import { ResizerState } from '../types/type'

const clamp = (value: number, min: number, max: number) => {
  if (!Number.isFinite(value)) return min

  return Math.max(min, Math.min(max, Math.round(value)))
}

export const useResizerStore = create<ResizerState>(set => ({
  unit: 'pixels',
  width: 1920,
  height: 1080,
  keepAspectRatio: true,

  setUnit: unit =>
    set({
      unit,
      width: unit === 'pixels' ? 1920 : 100,
      height: unit === 'pixels' ? 1080 : 100
    }),

  setWidth: value =>
    set(state => {
      const max = state.unit === 'pixels' ? 16384 : 500

      const width = clamp(value, 1, max)

      return {
        width,
        height: state.keepAspectRatio ? clamp((width * state.height) / Math.max(1, state.width), 1, max) : state.height
      }
    }),

  setHeight: value =>
    set(state => {
      const max = state.unit === 'pixels' ? 16384 : 500

      const height = clamp(value, 1, max)

      return {
        height,
        width: state.keepAspectRatio ? clamp((height * state.width) / Math.max(1, state.height), 1, max) : state.width
      }
    }),

  setKeepAspectRatio: locked => set({ keepAspectRatio: locked })
}))
