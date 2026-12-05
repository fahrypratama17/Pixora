import { StatCardProps } from '../types/type'

const StatCard = ({ icon, value, label }: StatCardProps) => {
  return (
    <div className='rounded-2xl border border-slate-800 bg-[#151c23] p-5'>
      <div className='mb-4 text-lime-300'>{icon}</div>

      <p className='text-xl font-bold text-white'>{value}</p>

      <p className='mt-1 text-xs text-slate-500'>{label}</p>
    </div>
  )
}

export default StatCard
