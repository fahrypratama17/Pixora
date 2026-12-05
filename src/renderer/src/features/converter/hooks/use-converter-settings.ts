import { useConverterStore } from '../store/converter.store'

export const useConverterSettings = () => {
  const format = useConverterStore(state => state.format)

  const quality = useConverterStore(state => state.quality)

  const setFormat = useConverterStore(state => state.setFormat)

  const setQuality = useConverterStore(state => state.setQuality)

  return {
    format,
    quality,
    setFormat,
    setQuality
  }
}
