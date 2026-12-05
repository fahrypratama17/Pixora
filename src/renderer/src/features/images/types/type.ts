import { ReactNode } from 'react'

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
  selectImage: (id: string) => void
}

export interface StatCardProps {
  icon: ReactNode;
  value: string;
  label: string;
}

export interface WorkspaceProps {
  title: string;
  description: string;
  settings: ReactNode;
  actionLabel: string;
}
