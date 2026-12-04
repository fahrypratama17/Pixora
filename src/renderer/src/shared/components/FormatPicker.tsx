import { FormatProps } from '../types/type'
import { Button } from './ui/button';

function FormatPicker<T extends string>({ value, options, onChange }: FormatProps<T>) {
  return (
    <div className='grid grid-cols-2 gap-2'>
      {options.map(option => {
        const selected = value === option.value;

        return (
          <Button
            key={option.value}
            type='button'
            onClick={() => onChange(option.value)}
            className={`rounded-xl border p-3 text-left transition ${
              selected
              ? "border-lime-500 bg-lime-950/40"
              : "border-slate-700 bg-slate-900 hover:border-slate-500"
            }`}
          >
            <span className={`block text-sm font-semibold ${
              selected ? "text-lime-200" : "text-slate-200"
            }`}
            >
              {option.detail && (
                <span className='mt-1 block text-xs text-slate-500'>
                  {option.detail}
                </span>
              )}
            </span>
          </Button>
        )
      })}
    </div>
  )
}

export default FormatPicker
