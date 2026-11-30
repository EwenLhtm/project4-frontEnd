import { Copy, File } from "lucide-react"
import { NoticeMessage } from "../components/common/NoticeMessage"
import { PageLayout } from "../components/common/PageLayout"
import { buttonClass } from "../utils/styles"
import type { FileRecord, Notice } from "../utils/types"
import { useNavigate } from "react-router-dom"

export function UploadSuccessPage() {
  const navigate = useNavigate()

  const file: FileRecord = {
    id: 1,
    name :"test",
    size: 10,
    expiresInDays: 1,
    isExpired: false,
    password: ""
  };
  const shareUrl: string = "";
  const notice: Notice | null = null;

  function onCopy() {};
  
  function onOpen() {};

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
              <p className="truncate font-medium">{file.name}</p>
              <p className="text-[10px] text-[#777]">{file.size}</p>
            </div>
          </div>
          <p className="text-xs leading-5">
            Félicitations, ton fichier sera conservé chez nous pendant{" "}
            {file.expiresInDays === 1
              ? "une journée"
              : file.expiresInDays === 7
                ? "une semaine"
                : `${file.expiresInDays} jours`}
            !
          </p>
          <div className="rounded-md bg-[#f7f5f4] px-3 py-2 text-xs text-[#b9784a]">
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
          <p className="text-center text-[10px] text-[#777]">
            Aperçu local : aucun fichier n'a été envoyé à un serveur.
          </p>
          <button
            type="button"
            className="text-xs text-[#a66a42] underline"
            onClick={onOpen}
          >
            Ouvrir l'aperçu du téléchargement
          </button>
        </div>
      </section>
    </PageLayout>
  )
}
