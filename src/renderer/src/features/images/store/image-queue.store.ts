import { create } from 'zustand'
import type { QueuedImage } from '../types/type'
import { getExtension, isSupportedImage } from '../lib/image-utils'

type ImagePatch = Partial<Pick<QueuedImage, 'status' | 'outputPath' | 'outputSize' | 'error'>>

interface ImageQueueState {
  images: QueuedImage[]
  selectedId: string | null
  processing: boolean

  addImages: (files: File[]) => number
  removeImage: (id: string) => void
  clearImages: () => void
  selectImage: (id: string) => void

  patchImage: (id: string, patch: ImagePatch) => void

  setProcessing: (value: boolean) => void
}

const getIdentity = (file: File) => `${file.name}:${file.size}:${file.lastModified}`

export const useImageQueueStore = create<ImageQueueState>()((set, get) => ({
  images: [],
  selectedId: null,
  processing: false,

  addImages: files => {
    if (get().processing) return 0

    const current = get().images

    const seen = new Set(current.map(({ file }) => getIdentity(file)))

    const fresh: QueuedImage[] = []

    for (const file of files) {
      const identity = getIdentity(file)

      if (!isSupportedImage(file) || seen.has(identity)) {
        continue
      }

      seen.add(identity)

      fresh.push({
        id: crypto.randomUUID(),
        file,
        name: file.name,
        size: file.size,
        extension: getExtension(file.name),
        previewUrl: URL.createObjectURL(file),
        addedAt: Date.now(),
        status: 'pending'
      })
    }

    if (fresh.length > 0) {
      set({
        images: [...current, ...fresh],
        selectedId: get().selectedId ?? fresh[0].id
      })
    }

    return fresh.length
  },

  removeImage: id => {
    if (get().processing) return

    const { images, selectedId } = get()

    const target = images.find(image => image.id === id)

    if (target) {
      URL.revokeObjectURL(target.previewUrl)
    }

    const remaining = images.filter(image => image.id !== id)

    set({
      images: remaining,
      selectedId: selectedId === id ? (remaining[0]?.id ?? null) : selectedId
    })
  },

  clearImages: () => {
    if (get().processing) return

    get().images.forEach(image => {
      URL.revokeObjectURL(image.previewUrl)
    })

    set({
      images: [],
      selectedId: null
    })
  },

  selectImage: id => {
    const exists = get().images.some(image => image.id === id)

    if (exists) {
      set({ selectedId: id })
    }
  },

  patchImage: (id, patch) => {
    set(state => ({
      images: state.images.map(image => (image.id === id ? { ...image, ...patch } : image))
    }))
  },

  setProcessing: processing => {
    set({ processing })
  }
}))
