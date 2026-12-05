import { create } from 'zustand'

export type OutputFormat = 'webp' | 'png' | 'jpeg' | 'avif'

interface ConverterState {
  format: OutputFormat
  quality: number

  setFormat: (format: OutputFormat) => void
  setQuality: (quality: number) => void
}

export const useConverterStore = create<ConverterState>(set => ({
  format: 'webp',
  quality: 80,

  setFormat: format => set({ format }),

  setQuality: quality => set({ quality })
}))
