import type { FileRecord } from "./types"

export function formatFileSize(file: File) {
  if (file.size < 1024 * 1024) {
    return `${Math.max(1, Math.round(file.size / 1024))} Ko`
  }

  return `${(file.size / (1024 * 1024)).toLocaleString("fr-FR", {
    maximumFractionDigits: 1,
  })} Mo`
}

export function getExpiryLabel(file: FileRecord) {
  if (file.isExpired) {
    return "Ce fichier a expiré, il n'est plus stocké chez nous."
  }
  if (file.expiresInDays === 0) {
    return "Expire aujourd'hui"
  }
  if (file.expiresInDays === 1) {
    return "Expire demain"
  }
  return `Expire dans ${file.expiresInDays} jours`
}
