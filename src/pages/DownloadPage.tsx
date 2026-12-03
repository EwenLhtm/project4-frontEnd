import { Download, File } from "lucide-react"
import { Alert } from "../components/common/Alert"
import { Input } from "../components/common/Input"
import { NoticeMessage } from "../components/common/NoticeMessage"
import { PageLayout } from "../components/common/PageLayout"
import { buttonClass } from "../utils/styles"
import type { FileRecord, Notice } from "../utils/types"
import { useState } from "react"

export function DownloadPage() {
  const file: FileRecord | null = {
    id: 1,
    name :"test",
    size: 10,
    expiresInDays: 1,
    isExpired: false,
    password: "fdsfqs"
  };

  const [password, setPassword] = useState("");
  const notice: Notice | null = null;
  const isSignedIn: boolean = false;

  function onDownload() {};
  function onBack() {};
  function onAction() {};


  return (
    <PageLayout
      actionLabel={isSignedIn ? "Mon espace" : "Se connecter"}
      onAction={onAction}
    >
      <section className="w-full max-w-[520px] rounded-lg bg-white p-5 shadow-[0_8px_28px_rgba(94,48,42,0.12)] sm:p-7">
        {!file ? (
          <div className="flex flex-col items-center gap-4 text-center">
            <h1 className="text-lg font-semibold">Fichier introuvable</h1>
            <button type="button" className={buttonClass} onClick={onBack}>
              Retour à l'accueil
            </button>
          </div>
        ) : (
          <form className="flex flex-col gap-3" onSubmit={onDownload}>
            <h1 className="text-center text-lg font-semibold">
              Télécharger un fichier
            </h1>
            <div className="flex items-center gap-3 text-xs">
              <File size={16} aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{file.name}</p>
                <p className="text-[10px] text-[#777]">{file.size}</p>
              </div>
            </div>
            <Alert variant={file.isExpired ? "error" : "info"}>
              {file.isExpired
                ? "Ce fichier a expiré, il n'est plus stocké chez nous."
                : `Ce fichier expire dans ${
                    file.expiresInDays === 1
                      ? "1 jour"
                      : `${file.expiresInDays} jours`
                  }.`}
            </Alert>
            {file.password && (
              <Input
                label="Mot de passe"
                type="password"
                placeholder="Saisissez le mot de passe..."
                value={password}
                onChange={setPassword}
                className="gap-1"
              />
            )}
            <button
              type="submit"
              className={buttonClass}
              disabled={file.isExpired || (Boolean(file.password) && !password)}
            >
              <Download size={14} aria-hidden="true" />
              Télécharger
            </button>
            <NoticeMessage notice={notice} />
            <p className="text-center text-[10px] text-[#777]">
              Les téléchargements sont simulés dans cette maquette front-end.
            </p>
          </form>
        )}
      </section>
    </PageLayout>
  )
}
