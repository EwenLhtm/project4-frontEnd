import { useId } from "react"

export type SelectOption = {
  label: string
  value: string
}

export type SelectProps = {
  label: string
  options: SelectOption[]
  value?: string
  onChange?: (value: string) => void
  disabled?: boolean
  className?: string
}

export function Select({
  label,
  options,
  value,
  onChange,
  disabled = false,
  className = "w-full",
}: SelectProps) {
  const id = useId()

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="text-sm font-normal text-[#222222]">
        {label}
      </label>

      <select
        id={id}
        value={value}
        disabled={disabled}
        onChange={e => onChange?.(e.target.value)}
        className="
          h-9 w-full rounded-lg
          border border-[#DDDDDD]
          bg-white px-3
          text-sm text-[#222222]
          outline-none
          transition-colors
          focus:border-[#999999]
          disabled:cursor-not-allowed
          disabled:bg-gray-100
        "
      >
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}
