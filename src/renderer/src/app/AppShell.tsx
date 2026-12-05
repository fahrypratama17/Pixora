import { ReactNode } from 'react'
import AppSidebar, { PixoraFeature } from './AppSidebar'
import { ArrowLeftRight, Minimize2, ScanLine } from 'lucide-react'
import AppHeader from './AppHeader'

interface Props {
  active: PixoraFeature
  onNavigate: (feature: PixoraFeature) => void
  children: ReactNode
}

const tabs = [
  { id: 'converter', label: 'Convert', icon: ArrowLeftRight },
  { id: 'compressor', label: 'Compress', icon: Minimize2 },
  { id: 'resizer', label: 'Resize', icon: ScanLine }
] as const

const AppShell = ({ active, onNavigate, children }: Props) => {
  return (
    <div className='flex min-h-screen bg-[#0d1318] text-white'>
      <AppSidebar active={active} onNavigate={onNavigate} />

      <div className='min-w-0 flex-1'>
        <AppHeader active={active} />

        <nav className='flex gap-2 border-b border-slate-800 p-3 lg:hidden'>
          {tabs.map(tab => {
            const Icon = tab.icon

            return (
              <button
                key={tab.id}
                type='button'
                onClick={() => onNavigate(tab.id)}
                className={`flex flex-1 items-center justify-center gap-2 rounded-lg p-3 text-xs ${
                  active === tab.id ? 'bg-lime-900/40 text-lime-300' : 'bg-slate-800 text-slate-400'
                }`}
              >
                <Icon className='h-4 w-4' />
                {tab.label}
              </button>
            )
          })}
        </nav>

        <main>{children}</main>

        <footer className='border-t border-slate-800 px-8 py-5 text-xs text-slate-500'>
          Pixora Desktop — Frontend Preview
        </footer>
      </div>
    </div>
  )
}
export default AppShell
