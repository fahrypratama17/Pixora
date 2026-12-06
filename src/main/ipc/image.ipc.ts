import { dialog, ipcMain } from 'electron'
import { processImage } from '../service/image.service'
import type { ImageJob } from '../../renderer/src/shared/types/image.type'

export function registerImageHandlers() {
  ipcMain.handle('pixora:select-output-directory', async () => {
    const result = await dialog.showOpenDialog({
      title: 'Select Output Folder',
      properties: ['openDirectory']
    })

    if (result.canceled) {
      return null
    }

    return result.filePaths[0] ?? null
  })

  ipcMain.handle('pixora:process-image', async (_event, job: ImageJob) => {
    return processImage(job)
  })
}
