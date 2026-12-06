import { CloudUpload, File } from "lucide-react"
import { Input } from "../components/common/Input"
import { Select } from "../components/common/select"
import { NoticeMessage } from "../components/common/NoticeMessage"
import { PageLayout } from "../components/common/PageLayout"
import { buttonClass } from "../utils/styles"
import type { Notice } from "../utils/types"
import { formatFileSize } from "../utils/fileUtils"
import { useEffect, useRef, useState, type FormEvent } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import type { FichierResponse } from "../features/fichier/fichier.types"
import { upload } from "../features/fichier/fichierService"

export function UploadPage() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [file, setFile] = useState<File|null>(state?.file as File | null);
  const [tags, setTags] = useState<string[]>([""]);
  const [password, setPassword] = useState("");
  const [expiration, setExpirations] = useState("1");
  const [notice, setNotice] = useState<Notice | null>(null);

  const handleClick = () => {
    fileInputRef.current?.click();
  }

  const handleFileChange = (
    event : React.ChangeEvent<HTMLInputElement>
  ) => {
    const newFile = event.target.files?.[0];

    if (!newFile) return;

    setFile(newFile as File);
  };

  const addTagInput = () => {
    setTags((prev) => [...prev, ""]);
  };

  const updateTag = (index: number, value: string) => {
    setTags((prev) =>
      prev.map((tag, i) => (i === index ? value : tag))
    );
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      const fichierResponse: FichierResponse = await upload({
        file: file as File,
        expiration_time: expiration,
        password: password,
        tags: tags
      })

      navigate("/link", {
        state: {
          fichier: fichierResponse.fichier
        }
      })
    } catch (error: any) {
      setNotice({
        message: error.message,
        variant: "error"
      })
    } finally {

    }
  }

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
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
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
              onClick={handleClick}
            >
              Changer
            </button>
            <input
              ref={fileInputRef}
              type="file"
              hidden
              onChange={handleFileChange}
            />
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

          {localStorage.getItem("token") !== null && (
            <>
              <label className="text-sm font-medium">Tag</label>

              {tags.map((tag, index) => (
                <div key={index} className="flex items-center gap-2 w-full">
                  <Input
                    label=""
                    type="text"
                    placeholder="Ajouter un tag..."
                    value={tag}
                    disabled={index !== tags.length - 1}
                    onChange={(value) => updateTag(index, value)}
                  />

                  {index === tags.length - 1 && (
                    <button
                      type="button"
                      onClick={addTagInput}
                      className={buttonClass}
                      aria-label="Ajouter un tag"
                    >
                      +
                    </button>
                  )}
                </div>
              ))}
            </>
          )}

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
