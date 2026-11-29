export type HeaderLayout = "spread" | "grouped"

export type HeaderProps = {
  actionLabel?: string
  onAction?: () => void
  brand?: string
  layout?: HeaderLayout
  className?: string
}

export function Header({
  actionLabel,
  onAction,
  brand = "DataShare",
  layout = "spread",
  className = "",
}: HeaderProps) {
  const contentLayout =
    layout === "spread"
      ? "mx-auto max-w-[1016px] justify-between"
      : "justify-start gap-5 px-7 sm:gap-16"

  return (
    <header className={`w-full ${className}`}>
      <div className={`flex h-[78px] w-full items-center ${contentLayout}`}>
        <span className="text-2xl font-bold leading-8 text-black">{brand}</span>
        {actionLabel && (
          <button
            type="button"
            onClick={onAction}
            className="h-8 whitespace-nowrap rounded-md bg-[#292929] px-3 text-xs text-white transition-colors hover:bg-[#3b3b3b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#292929]"
          >
            {actionLabel}
          </button>
        )}
      </div>
    </header>
  )
}
