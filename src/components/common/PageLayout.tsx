import type { ReactNode } from "react"
import { Header } from "./Header"

export function PageLayout({
  children,
  actionLabel,
  onAction,
}: {
  children: ReactNode
  actionLabel?: string
  onAction?: () => void
}) {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-[#ffa987] to-[#e87570] text-[#292929]">
      <Header actionLabel={actionLabel} onAction={onAction} />
      <main className="flex w-full flex-1 items-center justify-center px-4 py-8">
        {children}
      </main>
      <footer className="px-4 py-4 text-center text-[10px] text-[#542e31]/70">
        Copyright DataShare® 2025
      </footer>
    </div>
  )
}
