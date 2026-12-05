import { HardDrive, LockKeyhole, Sparkles } from 'lucide-react'
import { PixoraFeature } from './AppSidebar'

const titles: Record<PixoraFeature, string> = {
  converter: 'Converter',
  compressor: 'Compressor',
  resizer: 'Resizer'
}

interface Props {
  active: PixoraFeature
}

const AppHeader = ({ active }: Props) => {
  return (
    <header className='flex h-18 items-center justify-between border-b border-slate-800 bg-[#10161b] px-6'>
      <div className='flex items-center gap-3'>
        <span className='hidden text-sm text-slate-500 sm:inline'>Workspace</span>

        <span className='hidden text-slate-600 sm:inline'>/</span>

        <span className='text-sm font-semibold text-white'>{titles[active]}</span>

        <span className='hidden items-center gap-1 rounded-full bg-lime-950/50 px-3 py-1 text-xs text-lime-300 sm:flex'>
          <Sparkles className='h-3 w-3' />
          v0.1 Preview
        </span>
      </div>

      <div className='flex items-center gap-4 text-xs text-slate-400'>
        <span className='hidden items-center gap-2 md:flex'>
          <HardDrive className='h-4 w-4' />
          Local Files
        </span>

        <span className='flex items-center gap-2'>
          <LockKeyhole className='h-4 w-4 text-lime-300' />
          Offline Ready
        </span>
      </div>
    </header>
  )
}
export default AppHeader
