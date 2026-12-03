import { SettingProps } from '../types/type'

const SettingField = ({ label, hint, children }: SettingProps) => {
  return (
    <div className="space-y-3">
      <div>
        <p className="text-sm font-medium text-slate-200">{label}</p>

        {hint && <p className="mt-1 text-xs text-slate-200">{hint}</p>}
      </div>
      {children}
    </div>
  )
}

export default SettingField
