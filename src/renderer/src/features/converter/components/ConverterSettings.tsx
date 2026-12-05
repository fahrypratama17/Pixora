import SettingField from '@/shared/components/SettingField'
import { useConverterSettings } from '../hooks/use-converter-settings'
import FormatPicker from '@/shared/components/FormatPicker'
import QualitySlider from '@/shared/components/QualitySlider'
import { FileType2, Info } from 'lucide-react'
import { formats } from '../const/const';

const ConverterSettings = () => {
  const { format, quality, setFormat, setQuality } = useConverterSettings()

  return (
    <div className='space-y-7'>
      <SettingField label='Output Format' hint='Select your desired image format.'>
        <FormatPicker value={format} options={formats} onChange={setFormat} />
      </SettingField>

      <div className='border-t border-slate-800' />

      <QualitySlider value={quality} onChange={setQuality} disabled={format === 'png'} />

      <p className='flex items-start gap-2 text-xs leading-5 text-slate-500'>
        <Info className='h-4 w-4 shrink-0' />

        {format === 'png' ? 'PNG uses lossless compression.' : 'Higher quality generally produces larger files.'}
      </p>

      <div className='flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-900 p-4'>
        <FileType2 className='h-5 w-5 text-lime-300' />

        <div>
          <p className='text-sm font-semibold text-white'>Output Preview</p>

          <p className='mt-1 text-xs text-slate-400'>
            image-pixora.
            {format === 'jpeg' ? 'jpg' : format}
          </p>
        </div>
      </div>
    </div>
  )
}
export default ConverterSettings
