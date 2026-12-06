import sharp from 'sharp'
import { basename, dirname, extname, isAbsolute, join } from 'path'
import { ImageJob, ImageResult, OutputFormat } from '../../renderer/src/shared/types/image.type'
import { stat } from 'fs/promises'
import { randomUUID } from 'crypto'

const MAX_FILE_SIZE = 100 * 1024 * 1024
const MAX_PIXELS = 100_000_000
const MAX_DIMENSION = 16384

const allowedExtensions = new Set(['.png', '.jpg', '.jpeg', '.webp', '.avif'])

const allowedFormats = new Set(['webp', 'png', 'jpeg', 'avif'])

function validateDimension(value: number) {
  if (!Number.isInteger(value) || value < 1 || value > MAX_DIMENSION) {
    throw new Error('Invalid image dimension')
  }
}

function validateQuality(value: number) {
  if (!Number.isInteger(value) || value < 1 || value > 100) {
    throw new Error('Quality must be between 1 and 100')
  }
}

function getSourceFormat(format: string, compression?: string): OutputFormat {
  if (format === 'png' || format === 'jpeg' || format === 'webp') {
    return format
  }

  if (format === 'avif' || (format === 'heif' && compression === 'av1')) {
    return 'avif'
  }

  throw new Error('Unsopported source format')
}

export async function proccessImage(job: ImageJob): Promise<ImageResult> {
  if (!job || !isAbsolute(job.inputPath) || !allowedExtensions.has(extname(job.inputPath).toLowerCase())) {
    throw new Error('Invalid input image path')
  }

  const inputStat = await stat(job.inputPath)

  if (!inputStat.isFile() || inputStat.size > MAX_FILE_SIZE) {
    throw new Error('Invalid file or file exceeds 100 MB')
  }

  const outputDirectory = job.outputDirectory || dirname(job.inputPath)

  if (!isAbsolute(outputDirectory)) {
    throw new Error('Invalid output directory')
  }

  const outputStat = await stat(outputDirectory)

  if (!outputStat.isDirectory()) {
    throw new Error('Output directory does not exits')
  }

  const metadata = await sharp(job.inputPath, {
    limitInputPixels: MAX_PIXELS
  }).metadata()

  let pipeline = sharp(job.inputPath, {
    limitInputPixels: MAX_PIXELS
  }).autoOrient()

  let format: OutputFormat

  if (job.mode === 'converter') {
    if (!allowedFormats.has(job.format)) {
      throw new Error('Unsupported output format')
    }

    validateQuality(job.quality)
    format = job.format
  } else if (job.mode === 'compressor') {
    if (job.format !== 'webp' && job.format !== 'jpeg') {
      throw new Error('Unsupported compression format')
    }

    validateQuality(job.quality)
    format = job.format
  } else if (job.mode === 'resizer') {
    validateDimension(job.width)
    validateDimension(job.height)

    if (job.unit !== 'pixels' && job.unit !== 'percent') {
      throw new Error('Invalid resize unit')
    }

    const originalWidth = metadata.autoOrient?.width ?? metadata.width

    const originalHeight = metadata.autoOrient?.height ?? metadata.height

    if (!originalWidth || !originalHeight) {
      throw new Error('Could not read image dimensions')
    }

    const width = job.unit === 'percent' ? Math.max(1, Math.round((originalWidth * job.width) / 100)) : job.width

    const height = job.unit === 'percent' ? Math.max(1, Math.round((originalHeight * job.height) / 100)) : job.height

    validateDimension(width)
    validateDimension(height)

    if (width * height > MAX_PIXELS) {
      throw new Error('Target dimensions are too large')
    }

    pipeline = pipeline.resize(width, height, {
      fit: job.keepAspectRatio ? 'inside' : 'fill'
    })

    format = getSourceFormat(metadata.format, metadata.compression)
  } else {
    throw new Error('Unsupported image operation')
  }

  if (job.mode !== 'resizer') {
    switch (format) {
      case 'webp':
        pipeline = pipeline.webp({
          quality: job.quality
        })
        break

      case 'jpeg':
        pipeline = pipeline.flatten({ background: '#ffffff' }).jpeg({
          quality: job.quality
        })
        break

      case 'png':
        pipeline = pipeline.png({
          compressionLevel: 9
        })
        break

      case 'avif':
        pipeline = pipeline.avif({
          quality: job.quality
        })
        break
    }
  } else {
    pipeline = pipeline.toFormat(format)
  }

  const extension = format === 'jpeg' ? 'jpg' : format

  const originalName = basename(job.inputPath, extname(job.inputPath))

  const outputName = `${originalName}-pixora-${randomUUID()}.${extension}`

  const outputPath = join(outputDirectory, outputName)

  const result = await pipeline.toFile(outputPath)

  return {
    outputPath,
    originalSize: inputStat.size,
    outputSize: result.size,
    width: result.width,
    height: result.height
  }
}
