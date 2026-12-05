import { useCompressorStore } from '../store/compressor.store'

export const useCompressorSetting = () => {
  const format = useCompressorStore(state => state.format)

  const quality = useCompressorStore(state => state.quality)

  const setFormat = useCompressorStore(state => state.setFormat)

  const setQuality = useCompressorStore(state => state.setQuality)

  return { format, quality, setFormat, setQuality }
}
