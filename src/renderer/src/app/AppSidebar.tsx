import { formatBytes } from '@/features/images/lib/image-utils'
import { useImageQueueStore } from '@/features/images/store/image-queue.store'
import { ArrowLeftRight, HardDrive, Layers3, Minimize2, ScanLine, ShieldCheck } from 'lucide-react'

export type PixoraFeature = 'converter' | 'compressor' | 'resizer'

interface Props {
  active: PixoraFeature
  onNavigate: (feature: PixoraFeature) => void
}

const navigation = [
  {
    id: 'converter',
    label: 'Converter',
    description: 'Change file format',
    icon: ArrowLeftRight
  },
  {
    id: 'compressor',
    label: 'Compressor',
    description: 'Reduce file size',
    icon: Minimize2
  },
  {
    id: 'resizer',
    label: 'Resizer',
    description: 'Change dimensions',
    icon: ScanLine
  }
] as const

const AppSidebar = ({ active, onNavigate }: Props) => {
  const images = useImageQueueStore(state => state.images)
  const totalSize = images.reduce((total, image) => total + image.size, 0)

  return (
    <aside className='hidden min-h-screen w-64 shrink-0 flex-col border-r border-slate-800 bg-[#10161b] lg:flex'>
      <div className='flex items-center gap-3 p-6'>
        <div className='flex h-11 w-11 items-center justify-center rounded-xl bg-lime-300'>
          <Layers3 className='h-6 w-6 text-slate-950' />
        </div>

        <div>
          <h1 className='text-2xl font-bold tracking-tight text-white'>
            pixora<span className='text-lime-300'>.</span>
          </h1>
          <p className='text-[10px] uppercase tracking-widest text-slate-400'>Image Studio</p>
        </div>
      </div>

      <div className='mt-6 px-3'>
        <p className='mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500'>Workspace</p>

        <nav className='space-y-2'>
          {navigation.map(item => {
            const Icon = item.icon
            const selected = active === item.id

            return (
              <button
                key={item.id}
                type='button'
                onClick={() => onNavigate(item.id)}
                className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
                  selected
                    ? 'border-lime-800 bg-lime-950/40 text-lime-200'
                    : 'border-transparent text-slate-400 hover:bg-slate-800'
                }`}
              >
                <Icon className='h-5 w-5' />

                <div>
                  <p className='text-sm font-semibold'>{item.label}</p>
                  <p className='text-xs opacity-60'>{item.description}</p>
                </div>
              </button>
            )
          })}
        </nav>
      </div>

      <div className='mt-10 px-5'>
        <div className='mb-3 flex items-center gap-2 text-xs text-slate-500'>
          <HardDrive className='h-4 w-4' />
          Current Session
        </div>

        <div className='space-y-3 rounded-xl border border-slate-800 bg-slate-900 p-4'>
          <div className='flex justify-between text-sm'>
            <span className='text-slate-400'>Images</span>
            <span className='font-semibold text-white'>{images.length}</span>
          </div>

          <div className='flex justify-between text-sm'>
            <span className='text-slate-400'>Total Size</span>
            <span className='font-semibold text-white'>{formatBytes(totalSize)}</span>
          </div>
        </div>
      </div>

      <div className='mt-auto p-5'>
        <div className='rounded-xl border border-lime-900/40 bg-lime-950/20 p-4'>
          <div className='flex items-center gap-2 text-lime-300'>
            <ShieldCheck className='h-4 w-4' />
            <span className='text-xs font-semibold'>Privacy First</span>
          </div>

          <p className='mt-2 text-xs leading-5 text-slate-400'>Your image previews stay on your device.</p>
        </div>

        <p className='mt-4 text-xs text-slate-600'>Pixora v0.1.0</p>
      </div>
    </aside>
  )
}

export default AppSidebar
