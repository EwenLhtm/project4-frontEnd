import { CloudUpload } from "lucide-react"
import { PageLayout } from "../components/common/PageLayout"
import { useNavigate } from "react-router-dom";
import { useRef } from "react";
 
export default function HomePage() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);


  const handleClick = () => {
    fileInputRef.current?.click();
  }

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    navigate('/upload', {
      state: {
        file: file
      }
    });
  }

  function onAction() {
    if (localStorage.getItem("token")) {
      navigate('/dashboard');
    }else {
      navigate('/login');
    }
  }

  return (
    <PageLayout
      actionLabel={localStorage.getItem("token") ? "Mon espace" : "Se connecter"}
      onAction={onAction}
    >
      <div className="flex flex-col items-center gap-7 text-center">
        <h1 className="text-xl font-normal sm:text-2xl">
          Tu veux partager un fichier ?
        </h1>
        <button
          type="button"
          onClick={handleClick}
          aria-label="Choisir un fichier à partager"
          className="grid size-[76px] place-items-center rounded-full bg-[#2b102d] text-white shadow-[0_0_0_12px_rgba(80,34,49,0.12)] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#2b102d]"
        >
          <CloudUpload size={27} strokeWidth={1.8} aria-hidden="true" />
        </button>

        <input 
          ref={fileInputRef}
          type="file"
          hidden
          onChange={handleFileChange}
          aria-hidden="true"
        />
      </div>
    </PageLayout>
  )
}
