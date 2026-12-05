export type ImageExtension = 'png' | 'jpg' | 'jpeg' | 'webp' | 'avif'

export interface QueuedImage {
  id: string
  file: File
  name: string
  size: number
  extension: string
  previewUrl: string
  addedAt: number
}

export interface ImageQueueState {
  images: QueuedImage[]
  selectedId: string | null
  addImages: (files: File[]) => number
  removeImage: (id: string) => void
  clearImage: () => void
  selectedImage: (id: string) => void
}
