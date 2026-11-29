import { useId } from "react"

export type SegmentedControlOption = {
  label: string
  value: string
}

export type SegmentedControlProps = {
  options: SegmentedControlOption[]
  value: string
  onChange: (value: string) => void
  ariaLabel: string
  className?: string
}

export function SegmentedControl({
  options,
  value,
  onChange,
  ariaLabel,
  className = "",
}: SegmentedControlProps) {
  const name = useId()

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={`inline-flex h-[27px] items-stretch rounded-full border border-[#f3d4c1] bg-[#fbf0e9] p-[2px] ${className}`}
    >
      {options.map(option => (
        <label
          key={option.value}
          className="flex min-w-[51px] cursor-pointer items-center justify-center"
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
            className="peer sr-only"
          />
          <span className="flex-1 rounded-full px-2.5 py-1 text-center text-xs leading-4 text-[#222] transition-colors peer-checked:bg-[#e9796a] peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#e9796a]">
            {option.label}
          </span>
        </label>
      ))}
    </div>
  )
}
