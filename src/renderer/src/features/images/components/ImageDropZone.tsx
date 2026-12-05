import { useDropzone } from 'react-dropzone'
import { useCallback } from 'react'
import { useImageQueueStore } from '../store/image-queue.store'
import { toast } from 'sonner'
import { MAX_FILE_SIZE } from '../types/const'
import { UploadCloud, FolderOpen, FileImage, Plus } from 'lucide-react'

const ImageDropZone = () => {
  const addImages = useImageQueueStore(state => state.addImages)

  const handleDrop = useCallback(
    (files: File[]) => {
      const count = addImages(files)

      if (count > 0) {
        toast.success(`${count} gambar berhasil ditambahkan`)
      } else {
        toast.info('Tidak ada gambar baru')
      }
    },
    [addImages]
  )

  const { getRootProps, getInputProps, open, isDragActive, isDragReject } = useDropzone({
    onDropAccepted: handleDrop,
    onDropRejected: rejections => {
      const reasons = [...new Set(rejections.flatMap(item => item.errors.map(error => error.code)))]

      toast.error(`File ditolak: ${reasons.join(', ')}`)
    },
    noClick: true,
    noKeyboard: true,
    multiple: true,
    maxSize: MAX_FILE_SIZE,

    accept: {
      'image/png': ['.png'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/webp': ['.webp'],
      'image/avif': ['.avif']
    }
  })

  return (
    <div
      {...getRootProps()}
      className={`rounded-2xl border-2 border-dashed p-10 text-center transition ${
        isDragReject
          ? 'border-red-400 bg-red-950/20'
          : isDragActive
            ? 'border-lime-400 bg-lime-950/30'
            : 'border-slate-700 bg-[#151c23] hover:border-lime-700'
      }`}
    >
      <input {...getInputProps()} />

      <div className='mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-lime-950/40 text-lime-300'>
        <UploadCloud className='h-8 w-8' />
      </div>

      <h3 className='text-lg font-semibold text-white'>
        {isDragActive ? 'Lepaskan gambar di sini' : 'Drag & Drop Images'}
      </h3>

      <p className='mt-2 text-sm text-slate-400'>Tambahkan gambar untuk mulai memproses.</p>

      <button
        type='button'
        onClick={open}
        className='mx-auto mt-6 flex items-center gap-2 rounded-xl bg-lime-300 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-lime-200'
      >
        <FolderOpen className='h-4 w-4' />
        Browse Files
        <Plus className='h-4 w-4' />
      </button>

      <div className='mt-5 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-500'>
        <FileImage className='h-4 w-4' />

        <span>PNG · JPG · WebP · AVIF</span>

        <span>Maximum 100 MB</span>
      </div>
    </div>
  )
}

export default ImageDropZone
