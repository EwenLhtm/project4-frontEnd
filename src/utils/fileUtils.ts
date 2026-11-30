import type { Fichier } from "../features/fichier/fichier.types"

export function formatFileSize(file: File) {
  if (file.size < 1024 * 1024) {
    return `${Math.max(1, Math.round(file.size / 1024))} Ko`
  }

  return `${(file.size / (1024 * 1024)).toLocaleString("fr-FR", {
    maximumFractionDigits: 1,
  })} Mo`
}

export function getExpiryLabel(fichier: Fichier) {
  if (fichier.isExpired) {
    return "Ce fichier a expiré, il n'est plus stocké chez nous."
  }

  const ajourdhui = new Date();
  const date = new Date(fichier.expiration_date);
  const expiresInDays = Math.floor((ajourdhui.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

  if (expiresInDays === 0) {
    return "Expire aujourd'hui"
  }
  if (expiresInDays === 1) {
    return "Expire demain"
  }
  return `Expire dans ${expiresInDays} jours`
}
