import { useState } from 'react'
import { toast } from 'sonner'
import type { PixoraFeature } from '@/app/AppSidebar'
import type { ImageJobOptions } from '@/shared/types/image.type'
import { useImageQueueStore } from '../store/image-queue.store'
import { useConverterStore } from '../../converter/store/converter.store'
import { useCompressorStore } from '../../compressor/store/compressor.store'
import { useResizerStore } from '../../resizer/store/resizer.store'

function createJobOptions(mode: PixoraFeature, outputDirectory: string | null): ImageJobOptions {
  switch (mode) {
    case 'converter': {
      const { format, quality } = useConverterStore.getState()

      return {
        mode: 'converter',
        format,
        quality,
        outputDirectory
      }
    }

    case 'compressor': {
      const { format, quality } = useCompressorStore.getState()

      return {
        mode: 'compressor',
        format,
        quality,
        outputDirectory
      }
    }

    case 'resizer': {
      const { width, height, unit, keepAspectRatio } = useResizerStore.getState()

      return {
        mode: 'resizer',
        width,
        height,
        unit,
        keepAspectRatio,
        outputDirectory
      }
    }
  }
}

export function useImageProcessor(mode: PixoraFeature) {
  const [outputDirectory, setOutputDirectory] = useState<string | null>(null)

  const processing = useImageQueueStore(state => state.processing)

  const selectOutputDirectory = async () => {
    if (!window.pixora) {
      toast.error('Electron API is unavailable')
      return
    }

    try {
      const directory = await window.pixora.selectOutputDirectory()

      if (directory) {
        setOutputDirectory(directory)
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to select output directory')
    }
  }

  const resetOutputDirectory = () => {
    setOutputDirectory(null)
  }

  const processImages = async () => {
    const store = useImageQueueStore.getState()

    if (store.processing) return

    if (!window.pixora) {
      toast.error('Electron preload API is unavailable')
      return
    }

    const images = [...store.images]

    if (images.length === 0) {
      toast.warning('Please add images first')
      return
    }

    const options = createJobOptions(mode, outputDirectory)

    let successCount = 0
    let failedCount = 0

    store.setProcessing(true)

    try {
      for (const image of images) {
        store.patchImage(image.id, {
          status: 'processing',
          error: undefined,
          outputPath: undefined,
          outputSize: undefined
        })

        try {
          const result = await window.pixora.processImage(image.file, options)

          store.patchImage(image.id, {
            status: 'success',
            outputPath: result.outputPath,
            outputSize: result.outputSize
          })

          successCount++
        } catch (error) {
          const message = error instanceof Error ? error.message : 'Unknown processing error'

          store.patchImage(image.id, {
            status: 'error',
            error: message
          })

          failedCount++
        }
      }
    } finally {
      store.setProcessing(false)
    }

    if (successCount > 0) {
      toast.success(`${successCount} image(s) processed successfully`)
    }

    if (failedCount > 0) {
      toast.error(`${failedCount} image(s) failed to process`)
    }
  }

  return {
    outputDirectory,
    processing,
    selectOutputDirectory,
    resetOutputDirectory,
    processImages
  }
}
