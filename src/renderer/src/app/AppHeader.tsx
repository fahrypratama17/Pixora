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
      </div>
    </header>
  )
}
export default AppHeader
