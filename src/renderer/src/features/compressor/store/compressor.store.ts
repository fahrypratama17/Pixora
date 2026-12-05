import { create } from 'zustand'

export type CompressFormat = 'webp' | 'jpeg'

interface CompressorState {
  format: CompressFormat
  quality: number

  setFormat: (format: CompressFormat) => void
  setQuality: (quality: number) => void
}

export const useCompressorStore = create<CompressorState>(set => ({
  format: 'webp',
  quality: 75,

  setFormat: format => set({ format }),

  setQuality: quality => set({ quality })
}))
