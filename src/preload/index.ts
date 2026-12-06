import { contextBridge, ipcRenderer, webUtils } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'
import { ImageJobOptions, ImageResult } from '../renderer/src/shared/types/image.type'

const pixoraAPI = {
  selectOutputDirectory: (): Promise<string | null> => {
    return ipcRenderer.invoke('pixora:select-output-directory')
  },

  processImage: (file: File, options: ImageJobOptions): Promise<ImageResult> => {
    const inputPath = webUtils.getPathForFile(file)

    if (!inputPath) {
      throw new Error('File path is unavailable. Select a local image.')
    }

    return ipcRenderer.invoke('pixora:process-image', {
      ...options,
      inputPath
    })
  }
}

if (process.contextIsolated) {
  contextBridge.exposeInMainWorld('electron', electronAPI)

  contextBridge.exposeInMainWorld('pixora', pixoraAPI)
} else {
  Object.assign(window, {
    electron: electronAPI,
    pixora: pixoraAPI
  })
}
