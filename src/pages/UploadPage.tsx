import type { FormEvent } from "react"
import { CloudUpload, File } from "lucide-react"
import { Input } from "../components/common/Input"
import { Select } from "../components/common/select"
import { NoticeMessage } from "../components/common/NoticeMessage"
import { PageLayout } from "../components/common/PageLayout"
import { buttonClass } from "../utils/styles"
import type { Notice } from "../utils/types"
import { formatFileSize } from "../utils/fileUtils"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

export function UploadPage() {
  const navigate = useNavigate()
  
  const file : File | null = null;
  const [password, setPassword] = useState("");
  const [expiration, setExpirations] = useState("");
  const notice: Notice | null = null;

  function onChangeFile() {};
  function onSubmit() {
    navigate('/link');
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
      <section className="w-full max-w-[440px] rounded-lg bg-white p-5 shadow-[0_8px_28px_rgba(94,48,42,0.12)] sm:p-7">
        <form className="flex flex-col gap-4" onSubmit={onSubmit}>
          <h1 className="text-center text-lg font-semibold">
            Ajouter un fichier
          </h1>

          <div className="flex min-w-0 items-center gap-3 text-xs">
            <File
              size={16}
              className="shrink-0 text-[#4c4c4c]"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">
                {file?.name ?? "Aucun fichier sélectionné"}
              </p>
              {file && (
                <p className="text-[10px] text-[#777]">
                  {formatFileSize(file)}
                </p>
              )}
            </div>
            <button
              type="button"
              className={buttonClass}
              onClick={onChangeFile}
            >
              Changer
            </button>
          </div>

          <Input
            label="Mot de passe"
            type="password"
            placeholder="Optionnel"
            value={password}
            onChange={setPassword}
            className="gap-1"
          />

          <Select
            label="Expiration"
            value={expiration}
            onChange={setExpirations}
            options={[
              { label: "Une journée", value: "1" },
              { label: "Deux jours", value: "2" },
              { label: "Trois jours", value: "3" },
              { label: "Une semaine", value: "7" },
            ]}
            className="gap-1"
          />

          <NoticeMessage notice={notice} />

          <button type="submit" className={`${buttonClass} self-center`}>
            <CloudUpload size={14} aria-hidden="true" />
            Téléverser
          </button>
        </form>
      </section>
    </PageLayout>
  )
}
