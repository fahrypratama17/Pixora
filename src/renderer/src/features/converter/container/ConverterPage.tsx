import { WorkspacePage } from '@/features/images/container/WorkspacePage'
import ConverterSettings from '../components/ConverterSettings'

const ConverterPage = () => {
  return (
    <WorkspacePage
      mode="converter"
      title='Image Converter'
      description='Convert images to WebP, PNG, JPG, or AVIF with customizable output quality.'
      settings={<ConverterSettings />}
      actionLabel='Convert Images'
    />
  )
}
export default ConverterPage
