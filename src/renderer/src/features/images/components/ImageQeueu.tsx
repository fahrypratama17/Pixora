import { Button } from '@/shared/components/ui/button'
import { useImageQueue } from '../hooks/use-image-queue'
import { Check, Files, Search, Trash2, X, LoaderCircle, CircleAlert } from 'lucide-react'
import { Input } from '@/shared/components/ui/input'
import { formatBytes } from '../lib/image-utils'

const ImageQeueu = () => {
  const {
    images,
    selectedId,
    selectedImage,
    filteredImages,
    processing,
    query,
    setQuery,
    selectImage,
    removeImage,
    clearImages
  } = useImageQueue()

  return (
    <section className='rounded-2xl border border-slate-800 bg-[#151c23] p-6'>
      <div className='mb-5 flex items-center justify-between'>
        <div>
          <h2 className='text-lg font-semibold text-white'>File Queue</h2>

          <p className='mt-1 text-xs text-slate-500'>{images.length} images added</p>
        </div>

        {images.length > 0 && (
          <Button
            type='button'
            onClick={clearImages}
            disabled={processing}
            className='flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-red-400 hover:bg-red-950/30'
          >
            <Trash2 className='h-4 w-4' />
            Clear All
          </Button>
        )}
      </div>

      {images.length > 4 && (
        <div className='mb-4 flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2'>
          <Search className='h-4 w-4 text-slate-500' />

          <Input
            type='text'
            value={query}
            onChange={event => setQuery(event.target.value)}
            placeholder='Search images...'
            className='w-full bg-transparent text-sm text-white outline-none'
          />
        </div>
      )}

      {images.length === 0 ? (
        <div className='flex min-h-36 flex-col items-center justify-center rounded-xl border border-slate-800 bg-slate-900/50'>
          <Files className='mb-3 h-8 w-8 text-slate-600' />

          <p className='text-sm text-slate-400'>No images added yet</p>
        </div>
      ) : (
        <div className='max-h-72 space-y-2 overflow-y-auto'>
          {filteredImages.length === 0 && <p className='py-5 text-center text-sm text-slate-500'>No matching images</p>}

          {filteredImages.map(image => {
            const active = image.id === selectedId

            return (
              <div
                key={image.id}
                className={`flex items-center gap-3 rounded-xl border p-3 ${
                  active ? 'border-lime-800 bg-lime-950/20' : 'border-slate-800 bg-slate-900'
                }`}
              >
                <button
                  type='button'
                  onClick={() => selectImage(image.id)}
                  className='flex min-w-0 flex-1 items-center gap-3 text-left'
                >
                  <img src={image.previewUrl} alt='' className='h-12 w-12 rounded-lg object-cover' />

                  <div className='min-w-0 flex-1'>
                    <p className='truncate text-sm font-medium text-white'>{image.name}</p>

                    <p className='mt-1 text-xs text-slate-500'>
                      {formatBytes(image.size)}
                      {' · '}
                      {image.extension.toUpperCase()}
                    </p>
                  </div>

                  {image.status === 'success' && <Check className='hidden h-4 w-4 text-lime-400 sm:block' />}
                </button>

                <button
                  type='button'
                  onClick={() => removeImage(image.id)}
                  disabled={processing}
                  className='rounded-lg p-2 text-slate-500 hover:bg-red-950/30 hover:text-red-400'
                >
                  <X className='h-4 w-4' />
                </button>

                <div className='mt-2'>
                  {image.status === 'pending' && <span className='text-xs text-slate-500'>Ready</span>}

                  {image.status === 'processing' && (
                    <span className='flex items-center gap-2 text-xs text-blue-400'>
                      <LoaderCircle className='h-3 w-3 animate-spin' />
                      Processing...
                    </span>
                  )}

                  {image.status === 'success' && (
                    <div className='space-y-1'>
                      <p className='text-xs font-medium text-lime-400'>Completed</p>

                      {image.outputSize !== undefined && (
                        <p className='text-xs text-slate-400'>
                          {formatBytes(image.size)}
                          {' → '}
                          {formatBytes(image.outputSize)}
                        </p>
                      )}

                      {image.outputPath && (
                        <p title={image.outputPath} className='max-w-52 truncate text-xs text-slate-500'>
                          {image.outputPath}
                        </p>
                      )}
                    </div>
                  )}

                  {image.status === 'error' && (
                    <div className='flex items-start gap-2 text-xs text-red-400'>
                      <CircleAlert className='h-3 w-3 shrink-0' />

                      <span className='wrap-break-word'>{image.error ?? 'Processing failed'}</span>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {selectedImage && (
        <div className='mt-5 rounded-xl border border-slate-800 bg-slate-900 p-4'>
          <p className='mb-3 text-xs uppercase tracking-wider text-slate-500'>Selected Preview</p>

          <div className='flex items-center gap-4'>
            <img
              src={selectedImage.previewUrl}
              alt={selectedImage.name}
              className='h-24 w-32 rounded-lg bg-slate-800 object-contain'
            />

            <div className='min-w-0'>
              <p className='truncate text-sm font-semibold text-white'>{selectedImage.name}</p>

              <p className='mt-2 text-xs text-slate-400'>{formatBytes(selectedImage.size)}</p>

              <p className='mt-1 text-xs text-lime-400'>Local Preview</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default ImageQeueu
