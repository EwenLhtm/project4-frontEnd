import type { ReactNode } from "react"
import { CircleAlert, Info, TriangleAlert } from "lucide-react"

export type AlertVariant = "info" | "warning" | "error"

export type AlertProps = {
  variant?: AlertVariant
  children: ReactNode
  className?: string
}

const alertIcons = {
  info: Info,
  warning: TriangleAlert,
  error: CircleAlert,
}

const alertStyles: Record<AlertVariant, string> = {
  info: "border-[#bfd2f8] bg-[#e7efff] text-[#355a9c]",
  warning: "border-[#f2d1b4] bg-[#fff7ef] text-[#b86226]",
  error: "border-[#f2b8b8] bg-[#ffe8e8] text-[#bd4444]",
}

export function Alert({
  variant = "info",
  children,
  className = "",
}: AlertProps) {
  const Icon = alertIcons[variant]
  const role = variant === "info" ? "status" : "alert"

  return (
    <div
      className={`inline-flex min-h-5 items-center gap-[5px] rounded-md border px-[5px] py-[2px] text-[10px] leading-[14px] ${alertStyles[variant]} ${className}`}
      role={role}
    >
      <Icon
        className="size-[11px] shrink-0"
        strokeWidth={1.8}
        aria-hidden="true"
      />
      <span>{children}</span>
    </div>
  )
}
