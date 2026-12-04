import { QualitySliderProps } from '../types/type'

const QualitySlider = ({ value, onChange, disabled = false, label = 'Image Quality' }: QualitySliderProps) => {
  return (
    <div className={disabled ? 'opacity-50' : ''}>
      <div className='mb-3 flex items-center justify-between'>
        <label className='text-sm text-slate-200'>{label}</label>

        <span className='rounded-lg bg-lime-950/50 px-3 py-1 text-sm font-semibold text-lime-300'>{value}%</span>
      </div>

      <input
        type='range'
        min={1}
        max={100}
        value={value}
        onChange={event => onChange(Number(event.target.value))}
        disabled={disabled}
        className='w-full accent-lime-400'
      />

      <div className='mt-2 flex justify-between text-xs text-slate-500'>
        <span>Smaller File</span>
        <span>Best Quality</span>
      </div>
    </div>
  )
}

export default QualitySlider
