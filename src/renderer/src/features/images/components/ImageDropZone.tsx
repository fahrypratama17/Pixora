import { useImageDropzone } from '../hooks/use-image-dropzone'
import { UploadCloud, FolderOpen, FileImage, Plus } from 'lucide-react'

const ImageDropZone = () => {
  const { getRootProps, getInputProps, open, isDragActive, isDragReject } = useImageDropzone()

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
