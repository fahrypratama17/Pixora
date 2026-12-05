import AppShell from './app/AppShell'
import { PixoraFeature } from './app/AppSidebar'
import { useState } from 'react'
import ConverterPage from './features/converter/container/ConverterPage'
import CompressorPage from './features/compressor/container/CompressorPage'
import ResizerPage from './features/resizer/container/ResizerPage'
import { Toaster } from 'sonner'

function App(): React.JSX.Element {
  const [active, setActive] = useState<PixoraFeature>('converter')

  return (
    <>
      <AppShell active={active} onNavigate={setActive}>
        {active === 'converter' && <ConverterPage />}

        {active === 'compressor' && <CompressorPage />}

        {active === 'resizer' && <ResizerPage />}
      </AppShell>

      <Toaster position='bottom-right' theme='dark' richColors closeButton />
    </>
  )
}

export default App
