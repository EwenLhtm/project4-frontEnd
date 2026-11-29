import React, { useId } from "react"

export type InputProps = {
  label: string
  placeholder?: string
  type?: React.HTMLInputTypeAttribute
  value?: string
  onChange?: (value: string) => void
  disabled?: boolean
  className?: string
}

export function Input({
  label,
  placeholder = "",
  type = "text",
  value,
  onChange,
  disabled = false,
  className = "w-full",
}: InputProps) {
  const id = useId()

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="text-sm font-normal text-[#222222]">
        {label}
      </label>

      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        onChange={e => onChange?.(e.target.value)}
        className="
          h-9 w-full rounded-lg
          border border-[#DDDDDD]
          bg-white px-3
          text-sm text-[#222222]
          placeholder:text-[#B5B5B5]
          outline-none
          transition-colors
          focus:border-[#999999]
          disabled:cursor-not-allowed
          disabled:bg-gray-100
        "
      />
    </div>
  )
}
