import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import type { FileRejection } from 'react-dropzone'
import { toast } from 'sonner'
import { useImageQueueStore } from '../store/image-queue.store'
import { MAX_FILE_SIZE } from '../types/const'

export const useImageDropzone = () => {
  const addImages = useImageQueueStore(state => state.addImages)

  const handleDrop = useCallback(
    (files: File[]) => {
      const count = addImages(files)

      if (count > 0) {
        toast.success(`${count} gambar berhasil ditambahkan`)
      } else {
        toast.info('Tidak ada gambar baru')
      }
    },
    [addImages]
  )

  const handleReject = useCallback(
    (rejections: FileRejection[]) => {
      const reasons = [
        ...new Set(
          rejections.flatMap(item =>
            item.errors.map(error => error.code)
          )
        )
      ]

      toast.error(`File ditolak: ${reasons.join(', ')}`)
    },
    []
  )

  const {
    getRootProps,
    getInputProps,
    open,
    isDragActive,
    isDragReject
  } = useDropzone({
    onDropAccepted: handleDrop,
    onDropRejected: handleReject,
    noClick: true,
    noKeyboard: true,
    multiple: true,
    maxSize: MAX_FILE_SIZE,

    accept: {
      'image/png': ['.png'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/webp': ['.webp'],
      'image/avif': ['.avif']
    }
  })

  return {
    getRootProps,
    getInputProps,
    open,
    isDragActive,
    isDragReject
  }
}
