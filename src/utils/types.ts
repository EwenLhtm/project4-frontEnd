export type Notice = {
  message: string
  variant: "info" | "error"
}

export type FileRecord = {
  id: number
  name: string
  size: number
  expiresInDays: number
  isExpired: boolean
  password?: string
}
