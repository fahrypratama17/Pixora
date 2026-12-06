import SettingField from '@/shared/components/SettingField'
import { useResizerStore } from '../store/resizer.store'
import { inputClass } from '../const/const'
import { Info, Link2, Unlink2 } from 'lucide-react'

const ResizerSettings = () => {
  const { unit, width, height, keepAspectRatio, setUnit, setWidth, setHeight, setKeepAspectRatio } = useResizerStore()

  return (
    <div className='space-y-7'>
      <SettingField label='Resize Mode' hint='Choose pixels or percentage.'>
        <div className='grid grid-cols-2 gap-2'>
          <button
            type='button'
            onClick={() => setUnit('pixels')}
            className={`rounded-xl border p-3 text-sm ${
              unit === 'pixels'
                ? 'border-lime-500 bg-lime-950/40 text-lime-200'
                : 'border-slate-700 bg-slate-900 text-slate-400'
            }`}
          >
            Pixels
          </button>

          <button
            type='button'
            onClick={() => setUnit('percent')}
            className={`rounded-xl border p-3 text-sm ${
              unit === 'percent'
                ? 'border-lime-500 bg-lime-950/40 text-lime-200'
                : 'border-slate-700 bg-slate-900 text-slate-400'
            }`}
          >
            Percentage
          </button>
        </div>
      </SettingField>

      <div className='border-t border-slate-800' />

      <SettingField
        label='Target Dimensions'
        hint={unit === 'pixels' ? 'Dimensions in pixels.' : 'Dimensions relative to the original.'}
      >
        <div className='grid grid-cols-2 gap-3'>
          <label className='space-y-2'>
            <span className='text-xs text-slate-400'>Width</span>

            <input
              type='number'
              min={1}
              max={unit === 'pixels' ? 16384 : 500}
              value={width}
              onChange={event => setWidth(Number(event.target.value))}
              className={inputClass}
            />
          </label>

          <label className='space-y-2'>
            <span className='text-xs text-slate-400'>Height</span>

            <input
              type='number'
              min={1}
              max={unit === 'pixels' ? 16384 : 500}
              value={height}
              onChange={event => setHeight(Number(event.target.value))}
              className={inputClass}
            />
          </label>
        </div>

        <button
          type='button'
          onClick={() => setKeepAspectRatio(!keepAspectRatio)}
          className={`mt-4 flex items-center gap-2 text-xs ${keepAspectRatio ? 'text-lime-300' : 'text-slate-400'}`}
        >
          {keepAspectRatio ? <Link2 className='h-4 w-4' /> : <Unlink2 className='h-4 w-4' />}
          Keep Aspect Ratio:
          {keepAspectRatio ? ' ON' : ' OFF'}
        </button>
      </SettingField>
    </div>
  )
}
export default ResizerSettings
