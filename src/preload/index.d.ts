import type { ImageJobOptions, ImageResult } from '../../shared/image.types'

declare global {
  interface Window {
    pixora: {
      selectOutputDirectory: () => Promise<string | null>
      processImage: (file: File, options: ImageJobOptions) => Promise<ImageResult>
    }
  }
}

export {}
