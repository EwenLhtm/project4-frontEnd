import { Download, File, LockKeyhole, LogOut, Plus, Trash2 } from "lucide-react"
import { SegmentedControl } from "../components/common/SegmentedControl"
import { NoticeMessage } from "../components/common/NoticeMessage"
import { buttonClass } from "../utils/styles"
import type { Notice } from "../utils/types"
import { getExpiryLabel } from "../utils/fileUtils"
import { useNavigate } from "react-router-dom"
import { useAppDispatch, useAppSelector } from "../hooks/redux"
import { fetchFichier } from "../features/fichier/fichierSlice"
import { useEffect, useState } from "react"
import type { Fichier } from "../features/fichier/fichier.types"
import { remove } from "../features/fichier/fichierService"

export function DashboardPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { fichiers } = useAppSelector((state) => state.fichiers);
  const [filter, setFilter] = useState("all");
  const [notice, setNotice] = useState<Notice | null>(null);
  const [filterList, setFilterList] = useState([
                { label: "Tous", value: "all" },
                { label: "Actifs", value: "active" },
                { label: "Expiré", value: "expired" },
              ]);

  useEffect(() => {
    dispatch(fetchFichier());
  }, [dispatch]);

  useEffect(() => {
    const newFilterList = fichiers.flatMap((fichier) =>
      fichier.tags.map((tag) => ({
        label: tag.name,
        value: tag.name,
      }))
    );

    // Supprime les doublons
    const uniqueFilters = Array.from(
      new Map(newFilterList.map((filter) => [filter.value, filter])).values()
    );

    setFilterList([
      { label: "Tous", value: "all" },
      { label: "Actifs", value: "active" },
      { label: "Expiré", value: "expired" },
      ...uniqueFilters
    ]);
  }, [fichiers]);

  function onFilterChange(value: string) {
    setFilter(value);
  };
  
  function onAddFile() {
    navigate('/upload');
  };

  function onLogout() {
    localStorage.clear();

    navigate('/');
  };

  async function onDelete(id: number) {
    try {
      await remove(id);

      dispatch(fetchFichier());
    } catch (error: any ) {
      setNotice( {
        message: error.message,
        variant: "error"
      })
    }
  };

  function onOpenFile(fichier: Fichier) {
      navigate("/link", {
        state: {
          fichier: fichier
        }
      })
  };

  const visibleFiles = fichiers.filter(fichier => {
    if (filter === "all" ) return true
    if (filter === "active") return !fichier.isExpired
    if (filter === "expired") return fichier.isExpired
    
    return fichier.tags.some((tag) => tag.name === filter);
  })

  return (
    <div className="flex min-h-screen bg-[#fffaf6] text-[#292929]">
      <aside className="hidden w-52 shrink-0 flex-col bg-gradient-to-b from-[#ffa987] to-[#e87570] p-6 md:flex">
        <span className="text-2xl font-bold">DataShare</span>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="flex min-h-[78px] flex-wrap items-center justify-end gap-3 border-b border-[#f1e4dc] px-4 py-4 sm:px-8">
          <span className="mr-auto text-xl font-bold md:hidden">DataShare</span>
          <button type="button" className={buttonClass} onClick={onAddFile}>
            <Plus size={14} aria-hidden="true" />
            Ajouter des fichiers
          </button>
          <button type="button" className={buttonClass} onClick={onLogout}>
            <LogOut size={14} aria-hidden="true" />
            Déconnexion
          </button>
        </header>

        <main className="mx-auto max-w-5xl px-4 py-7 sm:px-8 sm:py-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-xl font-semibold">Mes fichiers</h1>
            <SegmentedControl
              ariaLabel="Filtrer les fichiers"
              options={filterList}
              value={filter}
              onChange={onFilterChange}
            />
          </div>

          <div className="mt-5">
            <NoticeMessage notice={notice} />
          </div>

          <div className="mt-5 overflow-hidden rounded-lg border border-[#f1ddd0] bg-white">
            {visibleFiles.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-[#777]">
                Aucun fichier dans cette catégorie.
              </p>
            ) : (
              visibleFiles.map(file => (
                <article
                  key={file.id}
                  className="flex flex-col gap-3 border-b border-[#f4e9e2] p-3 last:border-b-0 sm:flex-row sm:items-center sm:px-4"
                >
                  <File
                    size={16}
                    className="hidden shrink-0 sm:block"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{file.name}</p>
                    <p
                      className={`mt-0.5 text-[11px] ${
                        file.isExpired ? "text-[#B30000]" : "text-[#575757]"
                      }`}
                    >
                      {getExpiryLabel(file)}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {file.password && (
                      <LockKeyhole
                        size={14}
                        className="text-[#555]"
                        aria-label="Protégé par mot de passe"
                      />
                    )}
                    {!file.isExpired && (
                      <button
                        type="button"
                        className={buttonClass}
                        onClick={() => onOpenFile(file)}
                      >
                        <Download size={13} aria-hidden="true" />
                        Accéder
                      </button>
                    )}
                    <button
                      type="button"
                      className={buttonClass}
                      onClick={() => onDelete(file.id)}
                      aria-label={`Supprimer ${file.name}`}
                    >
                      <Trash2 size={13} aria-hidden="true" />
                      Supprimer
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
