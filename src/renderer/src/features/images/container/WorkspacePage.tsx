import type { ReactNode } from 'react'
import { ArrowRight, FolderOpen, RotateCcw, LoaderCircle, ShieldCheck } from 'lucide-react'
import ImageDropZone from '../components/ImageDropZone'
import ImageQeueu from '../components/ImageQeueu'
import type { PixoraFeature } from '@/app/AppSidebar'
import { useImageProcessor } from '../hooks/use-image-proccessor'
import { useImageQueueStore } from '../store/image-queue.store'

interface Props {
  mode: PixoraFeature
  title: string
  description: string
  settings: ReactNode
  actionLabel: string
}

export function WorkspacePage({ mode, title, description, settings, actionLabel }: Props) {
  const images = useImageQueueStore(state => state.images)

  const { outputDirectory, processing, selectOutputDirectory, resetOutputDirectory, processImages } =
    useImageProcessor(mode)

  const completed = images.filter(image => image.status === 'success' || image.status === 'error').length

  const progress = images.length > 0 ? Math.round((completed / images.length) * 100) : 0

  return (
    <div className='mx-auto max-w-360 space-y-8 p-6 lg:p-10'>
      <div>
        <p className='mb-2 text-xs font-semibold uppercase tracking-widest text-lime-400'>Pixora Image Toolkit</p>

        <h1 className='text-3xl font-bold text-white'>
          {title}
          <span className='text-lime-300'>.</span>
        </h1>

        <p className='mt-3 text-sm text-slate-400'>{description}</p>
      </div>

      <div className='grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_350px]'>
        <div className='min-w-0 space-y-6'>
          <ImageDropZone />

          <ImageQeueu />

          <div className='flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900 p-4'>
            <ShieldCheck className='h-5 w-5 text-lime-300' />

            <div>
              <p className='text-sm font-semibold text-white'>Local Image Processing</p>

              <p className='mt-1 text-xs text-slate-400'>Images are processed locally using Sharp.</p>
            </div>
          </div>
        </div>

        <aside className='rounded-2xl border border-slate-800 bg-[#151c23] xl:sticky xl:top-6'>
          <div className='border-b border-slate-800 p-6'>
            <h2 className='text-lg font-semibold text-white'>Output Settings</h2>

            <p className='mt-2 text-xs text-slate-500'>Customize your image output</p>
          </div>

          <div className='space-y-7 p-6'>
            {settings}

            <div className='border-t border-slate-800 pt-6'>
              <h3 className='text-sm font-semibold text-white'>Output Directory</h3>

              <p className='mt-2 text-xs text-slate-500'>{outputDirectory ?? 'Same folder as source image'}</p>

              <div className='mt-4 flex gap-2'>
                <button
                  type='button'
                  disabled={processing}
                  onClick={selectOutputDirectory}
                  className='flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-3 py-3 text-xs font-medium text-white hover:border-lime-500 disabled:opacity-50'
                >
                  <FolderOpen className='h-4 w-4' />
                  Browse
                </button>

                <button
                  type='button'
                  disabled={processing}
                  onClick={resetOutputDirectory}
                  aria-label='Reset output folder'
                  className='rounded-xl border border-slate-700 p-3 text-slate-400 hover:text-white disabled:opacity-50'
                >
                  <RotateCcw className='h-4 w-4' />
                </button>
              </div>
            </div>
          </div>

          <div className='border-t border-slate-800 p-6'>
            {processing && (
              <div className='mb-5 space-y-3'>
                <div className='flex justify-between text-xs text-slate-400'>
                  <span>Processing images...</span>
                  <span>{progress}%</span>
                </div>

                <div className='h-2 overflow-hidden rounded-full bg-slate-800'>
                  <div className='h-full rounded-full bg-lime-400 transition-all' style={{ width: `${progress}%` }} />
                </div>

                <p className='text-xs text-slate-500'>
                  {completed} of {images.length} completed
                </p>
              </div>
            )}

            <button
              type='button'
              disabled={processing || images.length === 0}
              onClick={processImages}
              className='flex w-full items-center justify-center gap-2 rounded-xl bg-lime-300 px-4 py-3 text-sm font-bold text-slate-950 transition hover:bg-lime-200 disabled:cursor-not-allowed disabled:opacity-40'
            >
              {processing ? (
                <>
                  <LoaderCircle className='h-4 w-4 animate-spin' />
                  Processing...
                </>
              ) : (
                <>
                  {actionLabel}
                  <ArrowRight className='h-4 w-4' />
                </>
              )}
            </button>

            <p className='mt-3 text-center text-xs text-slate-500'>{images.length} image(s) in queue</p>
          </div>
        </aside>
      </div>
    </div>
  )
}
