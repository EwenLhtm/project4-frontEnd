import { Copy, File } from "lucide-react"
import { NoticeMessage } from "../components/common/NoticeMessage"
import { PageLayout } from "../components/common/PageLayout"
import { buttonClass } from "../utils/styles"
import type {  Notice } from "../utils/types"
import type { Fichier } from "../features/fichier/fichier.types"
import { useNavigate, useLocation } from "react-router-dom"
import { getDayLeft, formatFileSize } from "../utils/fileUtils"
import { useState } from "react";

export function UploadSuccessPage() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const fichier: Fichier = state?.fichier as Fichier
  const dayLeft = getDayLeft(fichier);
  const sizeVisu = formatFileSize(fichier);
  const shareUrl: string = `${window.location.origin}/download/${fichier.url_token}`;
  const [notice, setNotice] = useState<Notice | null>(null);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setNotice({
        message: "Copier réussis",
        variant: "info"
      })
    } catch (error) {
      setNotice({
        message: "Erreur lors de la copie",
        variant: "error"
      })
    }
  };

  function onAction() {
    if (localStorage.getItem("token")) {
      navigate('/dashboard');
    }else {
      navigate('/login');
    }
  };

  return (
    <PageLayout
      actionLabel={localStorage.getItem("token") ? "Mon espace" : "Se connecter"}
      onAction={onAction}
    >
      <section className="w-full max-w-[500px] rounded-lg bg-white p-5 shadow-[0_8px_28px_rgba(94,48,42,0.12)] sm:p-7">
        <div className="flex flex-col gap-4">
          <h1 className="text-center text-lg font-semibold">
            Ajouter un fichier
          </h1>
          <div className="flex items-center gap-3 text-xs">
            <File size={16} aria-hidden="true" />
            <div className="min-w-0">
              <p className="truncate font-medium">{fichier.name}</p>
              <p className="text-[10px] text-[#575757]">{sizeVisu}</p>
            </div>
          </div>
          <p className="text-xs leading-5">
            Félicitations, ton fichier sera conservé chez nous pendant{" "}
            {dayLeft === 1
              ? "une journée"
              : dayLeft === 7
                ? "une semaine"
                : `${dayLeft} jours`}
            !
          </p>
          <div className="rounded-md bg-[#f7f5f4] px-3 py-2 text-xs text-[#794D2F]">
            {shareUrl}
          </div>
          <button
            type="button"
            className={`${buttonClass} self-center`}
            onClick={onCopy}
          >
            <Copy size={13} aria-hidden="true" />
            Copier le lien
          </button>
          <NoticeMessage notice={notice} />
        </div>
      </section>
    </PageLayout>
  )
}
