export type OutputFormat = 'webp' | 'png' | 'jpeg' | 'avif'

export type ImageJobOptions =
  | {
      mode: 'converter'
      format: OutputFormat
      quality: number
      outputDirectory: string | null
    }
  | {
      mode: 'compressor'
      format: 'webp' | 'jpeg'
      quality: number
      outputDirectory: string | null
    }
  | {
      mode: 'resizer'
      width: number
      height: number
      unit: 'pixels' | 'percent'
      keepAspectRatio: boolean
      outputDirectory: string | null
    }

export type ImageJob = ImageJobOptions & {
  inputPath: string
}

export interface ImageResult {
  outputPath: string
  originalSize: number
  outputSize: number
  width: number
  height: number
}
