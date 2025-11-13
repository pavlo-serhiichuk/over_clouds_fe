export interface UploadFile {
  id: string
  name: string
  progress: number
  status?: 'loading' | 'error' | 'done'
}

export interface UploadFileSchema {
  uploadedFiles?: UploadFile[]
  error?: string
}