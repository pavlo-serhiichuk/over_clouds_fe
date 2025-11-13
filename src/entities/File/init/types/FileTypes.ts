
export interface File {
  _id?: string
  name?: string
  type?: string
  size?: number
  path?: string
  date?: string
  userId?: string
  parent?: string
  children?: string[]
}

export interface FilesSchema {
  files?: File[]
  isLoading?: boolean
  error?: string | undefined
  currentFolderId?: string | null
  foldersHistory?: string[]
}