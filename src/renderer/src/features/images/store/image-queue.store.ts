import { create } from 'zustand'
import { ImageQueueState, QueuedImage } from '../types/type'
import { getExtension, isSupportedImage } from '../lib/image-utils'

const getIdentity = (file: File) => `${file.name}:${file.size}:${file.lastModified}`

export const useImageQueueStore = create<ImageQueueState>()((set, get) => ({
  images: [],
  selectedId: null,

  addImages: files => {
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
        addedAt: Date.now()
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

  clearImage: () => {
    get().images.forEach(image => {
      URL.revokeObjectURL(image.previewUrl)
    })

    set({
      images: [],
      selectedId: null
    })
  },

  selectedImage: id => {
    const exists = get().images.some(image => image.id === id)

    if (exists) {
      set({ selectedId: id })
    }
  }
}))
