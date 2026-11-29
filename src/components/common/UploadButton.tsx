
import React, { useRef } from "react";
import { CloudUpload } from "lucide-react";

export type UploadVariant =
  | "soft"
  | "outline"
  | "ghost"
  | "dark";

export interface UploadButtonProps {
  label?: string;
  variant?: UploadVariant;
  disabled?: boolean;
  accept?: string;
  multiple?: boolean;
  onFilesSelected?: (files: File[]) => void;
  className?: string;
}

const variants: Record<UploadVariant, string> = {
  soft: `
    bg-[#FCEBDD]
    border border-[#F4B58E]
    text-[#D96717]
    hover:bg-[#F9DFCA]
  `,
  outline: `
    bg-transparent
    border border-[#F29A63]
    text-[#E87522]
    hover:bg-[#FFF1E7]
  `,
  ghost: `
    bg-transparent
    border border-transparent
    text-[#E87522]
    hover:bg-[#FFF1E7]
  `,
  dark: `
    bg-[#292929]
    border border-[#292929]
    text-white
    hover:bg-[#3A3A3A]
  `,
};

const disabledVariants: Record<UploadVariant, string> = {
  soft: `
    bg-[#EBE7E4]
    border border-[#E5DFDB]
    text-[#B5AAA2]
  `,
  outline: `
    bg-transparent
    border border-[#C8BEB7]
    text-[#B5AAA2]
  `,
  ghost: `
    bg-transparent
    border border-transparent
    text-[#B5AAA2]
  `,
  dark: `
    bg-[#F1EEEC]
    border border-transparent
    text-[#B5AAA2]
  `,
};

export function UploadButton({
  label = "Téléverser",
  variant = "soft",
  disabled = false,
  accept,
  multiple = false,
  onFilesSelected,
  className = "",
}: UploadButtonProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleUpload = () => {
    inputRef.current?.click();
  };

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(event.target.files ?? []);

    if (files.length > 0) {
      onFilesSelected?.(files);
    }

    // Permet de sélectionner à nouveau le même fichier
    event.target.value = "";
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={handleChange}
        className="hidden"
        tabIndex={-1}
      />

      <button
        type="button"
        disabled={disabled}
        onClick={handleUpload}
        className={`
          inline-flex
          h-[34px]
          items-center
          justify-center
          gap-1.5
          rounded-lg
          px-2.5
          text-sm
          font-normal
          whitespace-nowrap
          transition-colors
          focus-visible:outline-2
          focus-visible:outline-offset-2
          focus-visible:outline-orange-500
          ${disabled
            ? disabledVariants[variant]
            : variants[variant]
          }
          ${className}
        `}
      >
        <CloudUpload size={15} strokeWidth={1.8} />

        <span>{label}</span>

        <CloudUpload size={15} strokeWidth={1.8} />
      </button>
    </>
  );
}
