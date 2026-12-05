import { ArrowRight, CheckCircle2, Cpu, FolderClosed, LockKeyhole } from 'lucide-react'
import { useImageQueueStore } from '../store/image-queue.store'
import { WorkspaceProps } from '../types/type'
import ImageDropZone from '../components/ImageDropZone'
import ImageQeueu from '../components/ImageQeueu'
import StatCard from '../components/StatCard'

export const WorkspacePage = ({ title, description, settings, actionLabel }: WorkspaceProps) => {
  const imageCount = useImageQueueStore(state => state.images.length)

  return (
    <div className='mx-auto max-360 space-y-8 p-6 lg:p-10'>
      <div className='flex flex-wrap items-start justify-between gap-4'>
        <div>
          <p className='mb-2 text-xs font-semibold uppercase tracking-widest text-lime-400'>Pixora Image Toolkit</p>

          <h1 className='text-3xl font-bold tracking-tight text-white'>
            {title}
            <span className='text-lime-300'>.</span>
          </h1>

          <p className='mt-3 max-w-xl text-sm text-slate-400'>{description}</p>
        </div>

        <div className='flex items-center gap-2 rounded-full border border-lime-900/50 bg-lime-950/30 px-4 py-2 text-xs text-lime-300'>
          <LockKeyhole className='h-4 w-4' />
          Private & Offline
        </div>
      </div>

      <div className='grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_350px]'>
        <div className='min-w-0 space-y-6'>
          <ImageDropZone />

          <ImageQeueu />

          <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
            <StatCard icon={<FolderClosed />} value={String(imageCount)} label='Images Queued' />

            <StatCard icon={<CheckCircle2 />} value='Offline' label='Local Preview' />

            <StatCard icon={<Cpu />} value='4' label='Supported Inputs' />
          </div>
        </div>

        <aside className='min-w-0 rounded-2xl border border-slate-800 bg-[#151c23] xl:sticky xl:top-6'>
          <div className='border-b border-slate-800 p-6'>
            <h2 className='text-lg font-semibold text-white'>Output Settings</h2>

            <p className='mt-2 text-xs text-slate-500'>Customize your image output</p>
          </div>

          <div className='p-6'>{settings}</div>

          <div className='border-t border-slate-800 p-6'>
            <button
              type='button'
              disabled
              title='Backend Sharp belum terhubung'
              className='flex w-full items-center justify-center gap-2 rounded-xl bg-lime-900/40 px-4 py-3 text-sm font-semibold text-lime-300/50'
            >
              {actionLabel}
              <ArrowRight className='h-4 w-4' />
            </button>

            <p className='mt-3 text-center text-xs leading-5 text-slate-500'>
              Processing will be available after Electron IPC + Sharp integration.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}
