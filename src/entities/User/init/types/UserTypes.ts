export interface User {
  id?: string
  email?: string
  password?: string
  diskSpace?: number
  usedSpace?: number
  avatar?: string | null
  files?: string[]
}

export interface UserSchema {
  _inited?: boolean
  user?: User
  isLoading?: boolean
  isAuth?: boolean
  error?: string | undefined
}