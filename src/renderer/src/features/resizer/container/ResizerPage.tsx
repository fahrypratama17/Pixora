import { WorkspacePage } from '@/features/images/container/WorkspacePage'
import ResizerSettings from '../components/ResizerSettings'

const ResizerPage = () => {
  return (
    <WorkspacePage
      mode="resizer"
      title='Image Resizer'
      description='Resize your images using custom dimensions while maintaining the desired aspect ratio.'
      settings={<ResizerSettings />}
      actionLabel='Resize Images'
    />
  )
}
export default ResizerPage
