import { Download, File } from "lucide-react"
import { Alert } from "../components/common/Alert"
import { Input } from "../components/common/Input"
import { NoticeMessage } from "../components/common/NoticeMessage"
import { PageLayout } from "../components/common/PageLayout"
import { buttonClass } from "../utils/styles"
import type { Notice } from "../utils/types"
import { useEffect, useState, type FormEvent } from "react"
import { useNavigate, useParams } from "react-router-dom"
import type { Fichier } from "../features/fichier/fichier.types"
import { download, getInfo } from "../features/fichier/fichierService"
import { formatFileSize, getDayLeft } from "../utils/fileUtils"

export function DownloadPage() {
  const navigate = useNavigate();
  const { token } = useParams<{ token: string}>();

  const [file, setFile] = useState<Fichier | null>(null)
  
  useEffect(() => {
    fetchFile();
  }, [token]);

  const fetchFile = async () => {
    try {
      const fichierResponse = await getInfo(token as string);
      setFile(fichierResponse.fichier as Fichier);
      setIsPassword(fichierResponse.password as boolean);
      setDayLeft(getDayLeft(fichierResponse.fichier as Fichier));
    } catch (error) {
      console.error("Erreur lors de la récupération du fichier");
    }
  }

  const [isPassword, setIsPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState<Notice | null>(null);
  const [dayLeft, setDayLeft] = useState(0);

  async function onDownload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      await download(token as string, file!.name, password);

      setNotice( {
        message: "Le téléchargement s'est correctement lancé",
        variant: "info"
      })
    }catch (error: any) {
      setNotice( {
        message: error.message,
        variant: "error"
      })
    } finally {

    }
  };

  function onBack() {
    navigate('/');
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
                <p className="text-[10px] text-[#777]">{formatFileSize(file)}</p>
              </div>
            </div>
            <Alert variant={file.isExpired ? "error" : "info"}>
              {file.isExpired
                ? "Ce fichier a expiré, il n'est plus stocké chez nous."
                : `Ce fichier expire dans ${
                    dayLeft === 1
                      ? "1 jour"
                      : `${dayLeft} jours`
                  }.`}
            </Alert>
            {isPassword && (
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
              disabled={file.isExpired || (Boolean(isPassword) && !password)}
            >
              <Download size={14} aria-hidden="true" />
              Télécharger
            </button>
            <NoticeMessage notice={notice} />
          </form>
        )}
      </section>
    </PageLayout>
  )
}
