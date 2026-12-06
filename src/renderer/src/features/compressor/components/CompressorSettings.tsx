import SettingField from '@/shared/components/SettingField'
import { useCompressorSetting } from '../hooks/use-compressor-setting'
import FormatPicker from '@/shared/components/FormatPicker'
import QualitySlider from '@/shared/components/QualitySlider'
import { Info, TrendingDown } from 'lucide-react'
import { formats } from '../const/const'

const CompressorSettings = () => {
  const { format, quality, setFormat, setQuality } = useCompressorSetting()

  return (
    <div className='space-y-7'>
      <SettingField label='Compression Format' hint='Choose the optimized output format.'>
        <FormatPicker value={format} options={formats} onChange={setFormat} />
      </SettingField>

      <div className='border-t border-slate-800' />

      <QualitySlider value={quality} onChange={setQuality} label='Compression Quality' />

      <p className='flex items-start gap-2 text-xs text-slate-500'>
        <Info className='h-4 w-4 shrink-0' />
        Compression results depend on the original image.
      </p>
    </div>
  )
}
export default CompressorSettings
