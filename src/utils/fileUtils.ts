import type { Fichier } from "../features/fichier/fichier.types"

export function formatFileSize(file: File | Fichier) {
  if (file.size < 1024 * 1024) {
    return `${Math.max(1, Math.round(file.size / 1024))} Ko`
  }

  return `${(file.size / (1024 * 1024)).toLocaleString("fr-FR", {
    maximumFractionDigits: 1,
  })} Mo`
}

export function getDayLeft(fichier: Fichier) {
  const ajourdhui = new Date();
  const date = new Date(fichier.expiration_date);
  const expiresInDays = Math.floor((date.getTime() - ajourdhui.getTime()) / (1000 * 60 * 60 * 24));

  return expiresInDays;
}

export function getExpiryLabel(fichier: Fichier) {
  if (fichier.isExpired) {
    return "Ce fichier a expiré, il n'est plus stocké chez nous."
  }
  const expiresInDays = getDayLeft(fichier);

  if (expiresInDays === 0) {
    return "Expire aujourd'hui"
  }
  if (expiresInDays === 1) {
    return "Expire demain"
  }
  return `Expire dans ${expiresInDays} jours`
}
