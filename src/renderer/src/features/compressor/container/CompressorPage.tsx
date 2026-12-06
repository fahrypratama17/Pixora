import { WorkspacePage } from '@/features/images/container/WorkspacePage'
import CompressorSettings from '../components/CompressorSettings'

const CompressorPage = () => {
  return (
    <WorkspacePage
      mode="compressor"
      title='Image Compressor'
      description='Optimize your images and reduce file sizes using adjustable compression quality.'
      settings={<CompressorSettings />}
      actionLabel='Compress Images'
    />
  )
}
export default CompressorPage
