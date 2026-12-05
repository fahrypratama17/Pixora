import { useMemo, useState } from 'react'
import { useImageQueueStore } from '../store/image-queue.store'

export const useImageQueue = () => {
  const images = useImageQueueStore(state => state.images)
  const selectedId = useImageQueueStore(state => state.selectedId)

  const selectImage = useImageQueueStore(state => state.selectImage)
  const removeImage = useImageQueueStore(state => state.removeImage)
  const clearImage = useImageQueueStore(state => state.clearImage)

  const [query, setQuery] = useState('')

  const filteredImages = useMemo(() => {
    const keyword = query.trim().toLowerCase()

    return images.filter(image => image.name.toLowerCase().includes(keyword))
  }, [images, query])

  const selectedImage = useMemo(() => {
    return images.find(image => image.id === selectedId)
  }, [images, selectedId])

  return {
    images,
    selectedId,
    selectedImage,
    filteredImages,
    query,
    setQuery,
    selectImage,
    removeImage,
    clearImage
  }
}
